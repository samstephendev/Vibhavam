import { ArrowLeft, ImagePlus, X } from 'lucide-react';
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Button from '../../../components/Button';
import EmptyState from '../../../components/EmptyState';
import Field from '../../../components/Field';
import PageHeader from '../../../components/dashboard/PageHeader';
import SelectField from '../../../components/SelectField';
import TextareaField from '../../../components/TextareaField';
import { useCategories } from '../../../lib/mock/useMockData';
import type { Product } from '../../../lib/types';
import { useVendorData } from '../useVendorData';

const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB, checked again in PHP
const slugify = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function VendorProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, setProducts, vendorId } = useVendorData();
  const [categories] = useCategories();
  const existing = id ? products.find((p) => String(p.id) === id) : undefined;

  const [form, setForm] = useState({
    name: existing?.name ?? '',
    category_id: String(existing?.category_id ?? categories[0]?.id ?? 1),
    price: existing ? String(existing.price / 100) : '',
    mrp: existing ? String(existing.mrp / 100) : '',
    stock: existing ? String(existing.stock) : '',
    short_description: existing?.short_description ?? '',
    description: existing?.description ?? '',
  });
  const [images, setImages] = useState<{ file: File; url: string }[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Free preview URLs when a photo is removed (below) or when leaving the page.
  const urls = useRef<string[]>([]);
  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), []);

  if (id && !existing) {
    return <EmptyState icon={<ImagePlus className="h-6 w-6" />} title="Product not found" text="It is not one of your products." action={<Button to="/vendor/products">Your products</Button>} />;
  }

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function addImages(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    const bad = files.find((f) => !IMAGE_TYPES.includes(f.type) || f.size > MAX_IMAGE_BYTES);
    if (bad) {
      setErrors((x) => ({ ...x, images: `${bad.name}: use JPG, PNG or WebP under 2 MB.` }));
      return;
    }
    setErrors((x) => ({ ...x, images: '' }));
    const room = Math.max(0, 6 - images.length);
    const added = files.slice(0, room).map((file) => ({ file, url: URL.createObjectURL(file) }));
    urls.current.push(...added.map((a) => a.url));
    setImages((cur) => [...cur, ...added]);
  }

  function save(e: FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    const price = Number(form.price);
    const mrp = form.mrp === '' ? price : Number(form.mrp);
    const stock = Number(form.stock);
    if (form.name.trim().length < 3) errs.name = 'Enter a product name.';
    if (!(price > 0)) errs.price = 'Enter a price in rupees.';
    if (!(mrp >= price)) errs.mrp = 'MRP must be the same as or more than the price.';
    if (form.stock.trim() === '' || !Number.isInteger(stock) || stock < 0) errs.stock = 'Enter a whole number, 0 or more.';
    if (form.short_description.trim().length < 5) errs.short_description = 'Add a one-line description.';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const data = {
      name: form.name.trim(),
      slug: slugify(form.name),
      category_id: Number(form.category_id),
      price: Math.round(price * 100),
      mrp: Math.round(mrp * 100),
      stock,
      short_description: form.short_description.trim(),
      description: form.description.trim() || form.short_description.trim(),
    };
    setProducts((all) => {
      if (existing) return all.map((p) => (p.id === existing.id && p.vendor_id === vendorId ? { ...p, ...data } : p));
      const created: Product = { id: Math.max(0, ...all.map((p) => p.id)) + 1, vendor_id: vendorId, currency: 'INR', is_featured: false, ...data };
      return [created, ...all];
    });
    navigate('/vendor/products');
  }

  return (
    <>
      <Link to="/vendor/products" className="mb-4 inline-flex items-center gap-1 text-sm text-ink-muted hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> Products
      </Link>
      <PageHeader title={existing ? 'Edit product' : 'Add product'} />
      <form onSubmit={save} noValidate className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="card space-y-4 p-5 sm:p-6">
          <Field label="Product name" name="name" value={form.name} onChange={set('name')} error={errors.name} />
          <SelectField label="Category" name="category_id" value={form.category_id} onChange={set('category_id')} options={categories.map((c) => ({ value: String(c.id), label: c.name }))} />
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Price (₹)" name="price" type="number" min={1} value={form.price} onChange={set('price')} error={errors.price} />
            <Field label="MRP (₹)" name="mrp" type="number" min={1} value={form.mrp} onChange={set('mrp')} error={errors.mrp} />
            <Field label="Stock" name="stock" type="number" min={0} value={form.stock} onChange={set('stock')} error={errors.stock} />
          </div>
          <Field label="Short description" name="short_description" value={form.short_description} onChange={set('short_description')} error={errors.short_description} />
          <TextareaField label="Full description" name="description" rows={6} value={form.description} onChange={set('description')} />
        </div>

        <div className="space-y-4">
          <div className="card p-5">
            <h2 className="text-sm font-semibold">Photos</h2>
            <p className="mt-1 text-xs text-ink-muted">JPG, PNG or WebP, up to 2 MB each, 6 max. Preview only until the backend is connected.</p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {images.map((img) => (
                <div key={img.url} className="relative aspect-square overflow-hidden rounded-control border border-line">
                  <img src={img.url} alt="" className="h-full w-full object-cover" />
                  <button type="button" onClick={() => { URL.revokeObjectURL(img.url); setImages((cur) => cur.filter((x) => x !== img)); }} className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white" aria-label="Remove photo">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
              {images.length < 6 && (
                <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-control border border-dashed border-line text-xs text-ink-muted hover:border-ink hover:text-ink">
                  <ImagePlus className="h-5 w-5" />
                  Add
                  <input type="file" accept={IMAGE_TYPES.join(',')} multiple className="sr-only" onChange={addImages} />
                </label>
              )}
            </div>
            {errors.images && <p className="mt-2 text-xs text-primary">{errors.images}</p>}
          </div>
          <Button type="submit" className="w-full">{existing ? 'Save changes' : 'Add product'}</Button>
        </div>
      </form>
    </>
  );
}
