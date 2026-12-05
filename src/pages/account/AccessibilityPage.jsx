import Button from '@/components/ui/Button';
import A11yControls from '@/features/accessibility/A11yControls';
import { useA11y } from '@/features/accessibility/A11yContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const AccessibilityPage = () => {
  useDocumentTitle('Accessibility settings');
  const { reset } = useA11y();

  return (
    <div className="flex max-w-2xl flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Accessibility settings</h1>
        <p className="text-body mt-1">
          Changes apply straight away and are saved to your account, so they follow you to any device.
        </p>
      </div>
      <section className="border-line rounded-2xl border p-6">
        <A11yControls />
      </section>
      <section className="bg-surface flex flex-col gap-3 rounded-2xl p-6">
        <h2 className="text-lg font-bold">Preview</h2>
        <p className="text-body">
          This is sample product text. Check that it’s comfortable to read with your current settings.
        </p>
        <div className="flex gap-3">
          <Button>Primary button</Button>
          <Button variant="secondary">Secondary button</Button>
        </div>
      </section>
      <div>
        <Button variant="ghost" onClick={reset}>
          Reset to defaults
        </Button>
      </div>
    </div>
  );
};

export default AccessibilityPage;
