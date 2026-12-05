import { useState } from 'react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import Icon from '@/components/ui/Icon';
import Pagination from '@/components/ui/Pagination';
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/States';
import { useToast } from '@/components/ui/Toast';
import { CATEGORIES, LOW_STOCK } from '@/constants/catalog';
import ProductFormModal from '@/features/admin/ProductFormModal';
import ProductImage from '@/features/products/components/ProductImage';
import { productsApi } from '@/features/products/productsApi';
import { useDebounce } from '@/hooks/useDebounce';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useRequest } from '@/hooks/useRequest';
import { formatPrice } from '@/lib/format';

const PAGE_SIZE = 10;

const stockBadge = (stock) =>
  stock <= 0 ? (
    <Badge tone="danger">Out of stock</Badge>
  ) : stock <= LOW_STOCK ? (
    <Badge tone="warning">Low stock</Badge>
  ) : (
    <Badge tone="success">Active</Badge>
  );

const AdminProductsPage = () => {
  useDocumentTitle('Admin · Products');
  const { show } = useToast();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null); // null = closed, {} = new, product = edit
  const [deleting, setDeleting] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const q = useDebounce(search, 400);

  const { data, isLoading, error, reload } = useRequest(
    (signal) => productsApi.list({ q, category, page, limit: PAGE_SIZE, sort: 'newest' }, { signal }),
    [q, category, page],
  );

  const save = async (payload) => {
    if (editing?._id) {
      await productsApi.update(editing._id, payload);
      show('Product saved');
    } else {
      await productsApi.create(payload);
      show('Product added');
      setPage(1);
    }
    setEditing(null);
    reload();
  };

  const confirmDelete = async () => {
    setDeleteLoading(true);
    try {
      await productsApi.remove(deleting._id);
      show(`Deleted ${deleting.title}`);
      setDeleting(null);
      reload();
    } catch (err) {
      show(err.message, { tone: 'error' });
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-muted" role="status">
            {data ? `${data.total} products` : 'Loading…'}
          </p>
        </div>
        <Button onClick={() => setEditing({})}>
          <Icon name="plus" size={18} /> Add product
        </Button>
      </div>

      <div className="flex flex-wrap gap-3">
        <label htmlFor="admin-search" className="sr-only">
          Search products
        </label>
        <input
          id="admin-search"
          type="search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search by title or brand"
          className="border-line-strong h-11 min-w-60 flex-1 rounded-lg border px-3"
        />
        <label htmlFor="admin-category" className="sr-only">
          Category
        </label>
        <select
          id="admin-category"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          className="border-line-strong bg-paper h-11 rounded-lg border px-3"
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {error && <ErrorState message={error.message} onRetry={reload} />}
      {isLoading && <Skeleton className="h-96 w-full" />}
      {data?.data.length === 0 && (
        <EmptyState title="No products found" message="Try a different search or add a product." />
      )}

      {data?.data.length > 0 && (
        <div className="border-line overflow-x-auto rounded-xl border">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <caption className="sr-only">
              Products, page {data.page} of {data.pages}
            </caption>
            <thead className="bg-surface text-left">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Product
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Category
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Price
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Stock
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Status
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {data.data.map((product) => (
                <tr key={product._id} className="border-line border-t">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <ProductImage product={product} iconSize={20} className="size-11 shrink-0 rounded-lg" />
                      <div className="flex flex-col">
                        <span className="font-semibold">{product.title}</span>
                        <span className="text-muted">{product.brand}</span>
                      </div>
                    </div>
                  </td>
                  <td className="text-body px-4 py-3">{product.category}</td>
                  <td className="px-4 py-3 text-right">{formatPrice(product.price)}</td>
                  <td className="px-4 py-3 text-right">{product.stock}</td>
                  <td className="px-4 py-3">{stockBadge(product.stock)}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setEditing(product)}
                        aria-label={`Edit ${product.title}`}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="danger-outline"
                        onClick={() => setDeleting(product)}
                        aria-label={`Delete ${product.title}`}
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {data && <Pagination page={data.page} pages={data.pages} onChange={setPage} />}

      {editing && (
        <ProductFormModal
          key={editing._id ?? 'new'}
          isOpen
          product={editing._id ? editing : null}
          onClose={() => setEditing(null)}
          onSubmit={save}
        />
      )}

      <ConfirmDialog
        isOpen={Boolean(deleting)}
        title="Delete product?"
        description={
          deleting
            ? `“${deleting.title}” will be removed from the store. Past orders keep their own copy.`
            : ''
        }
        confirmLabel="Delete"
        isLoading={deleteLoading}
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
};

export default AdminProductsPage;
