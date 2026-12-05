import { useState } from 'react';
import Button from '@/components/ui/Button';
import { Input } from '@/components/ui/FormField';
import { Alert } from '@/components/ui/States';
import { useToast } from '@/components/ui/Toast';
import { useAuth } from '@/features/auth/AuthContext';
import { authApi } from '@/features/auth/authApi';
import { EMPTY_ADDRESS, validateAddress } from '@/features/checkout/checkoutReducer';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const ADDRESS_FIELDS = [
  ['fullName', 'Full name'],
  ['phone', 'Mobile number'],
  ['line1', 'Street address'],
  ['city', 'City'],
  ['state', 'State'],
  ['pincode', 'PIN code'],
];

const stripIds = (addresses) => addresses.map(({ _id, ...rest }) => rest);

const ProfilePage = () => {
  useDocumentTitle('Profile & addresses');
  const { user, updateUser } = useAuth();
  const { show } = useToast();
  const [name, setName] = useState(user.name);
  const [nameError, setNameError] = useState('');
  const [draft, setDraft] = useState(null); // new address being added
  const [draftErrors, setDraftErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const save = async (changes, message) => {
    setSaving(true);
    setError('');
    try {
      const { user: updated } = await authApi.updateProfile(changes);
      updateUser(updated);
      show(message);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const saveName = async (e) => {
    e.preventDefault();
    if (name.trim().length < 2) return setNameError('Enter your name');
    setNameError('');
    await save({ name: name.trim() }, 'Name updated');
  };

  const addAddress = async (e) => {
    e.preventDefault();
    const errors = validateAddress(draft);
    setDraftErrors(errors);
    if (Object.keys(errors).length) return;
    const ok = await save({ addresses: [...stripIds(user.addresses), draft] }, 'Address saved');
    if (ok) setDraft(null);
  };

  const removeAddress = (id) =>
    save({ addresses: stripIds(user.addresses.filter((a) => a._id !== id)) }, 'Address removed');

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <h1 className="text-3xl font-bold">Profile &amp; addresses</h1>
      {error && <Alert>{error}</Alert>}

      <form onSubmit={saveName} noValidate className="border-line flex flex-col gap-4 rounded-2xl border p-6">
        <h2 className="text-xl font-bold">Your details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={nameError}
            required
          />
          <Input label="Email" value={user.email} disabled hint="Email can’t be changed" />
        </div>
        <div>
          <Button type="submit" isLoading={saving && !draft}>
            Save name
          </Button>
        </div>
      </form>

      <section className="border-line flex flex-col gap-4 rounded-2xl border p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Saved addresses</h2>
          {!draft && user.addresses.length < 5 && (
            <Button variant="secondary" size="sm" onClick={() => setDraft(EMPTY_ADDRESS)}>
              Add address
            </Button>
          )}
        </div>

        {user.addresses.length === 0 && !draft && (
          <p className="text-body">
            No saved addresses yet. They’ll appear here after checkout, or add one now.
          </p>
        )}

        <ul className="grid gap-3 sm:grid-cols-2">
          {user.addresses.map((a) => (
            <li key={a._id} className="bg-surface flex flex-col gap-2 rounded-xl p-4 text-[15px]">
              <strong>{a.fullName}</strong>
              <span className="text-body">
                {a.line1}, {a.city}, {a.state} {a.pincode}
                <br />
                {a.phone}
              </span>
              <button
                type="button"
                onClick={() => removeAddress(a._id)}
                className="text-danger self-start text-sm underline underline-offset-4"
                aria-label={`Remove address for ${a.fullName}, ${a.city}`}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>

        {draft && (
          <form onSubmit={addAddress} noValidate className="border-line flex flex-col gap-4 border-t pt-4">
            <h3 className="text-lg font-bold">New address</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {ADDRESS_FIELDS.map(([field, label]) => (
                <Input
                  key={field}
                  label={label}
                  required
                  value={draft[field]}
                  error={draftErrors[field]}
                  onChange={(e) => setDraft((d) => ({ ...d, [field]: e.target.value }))}
                  className={field === 'line1' ? 'sm:col-span-2' : undefined}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <Button type="submit" isLoading={saving}>
                Save address
              </Button>
              <Button variant="secondary" onClick={() => setDraft(null)}>
                Cancel
              </Button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
};

export default ProfilePage;
