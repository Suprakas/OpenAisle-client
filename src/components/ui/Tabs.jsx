import { createContext, useContext, useId, useRef, useState } from 'react';
import clsx from 'clsx';

// Compound component:
// <Tabs defaultValue="a"><Tabs.List label="…"><Tabs.Tab value="a">A</Tabs.Tab></Tabs.List>
//   <Tabs.Panel value="a">…</Tabs.Panel></Tabs>
// Arrow keys move between tabs, as the WAI-ARIA tabs pattern expects.
const TabsContext = createContext(null);

const Tabs = ({ defaultValue, children, className }) => {
  const [value, setValue] = useState(defaultValue);
  const baseId = useId();
  return (
    <TabsContext.Provider value={{ value, setValue, baseId }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  );
};

const List = ({ label, children }) => {
  const ref = useRef(null);

  const onKeyDown = (event) => {
    const tabs = [...ref.current.querySelectorAll('[role="tab"]')];
    const index = tabs.indexOf(document.activeElement);
    const moves = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = tabs[(moves[event.key] + tabs.length) % tabs.length];
    next.focus();
    next.click();
  };

  return (
    <div
      ref={ref}
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className="border-line flex gap-1 border-b"
    >
      {children}
    </div>
  );
};

const Tab = ({ value, children }) => {
  const ctx = useContext(TabsContext);
  const selected = ctx.value === value;
  return (
    <button
      type="button"
      role="tab"
      id={`${ctx.baseId}-tab-${value}`}
      aria-selected={selected}
      aria-controls={`${ctx.baseId}-panel-${value}`}
      tabIndex={selected ? 0 : -1}
      onClick={() => ctx.setValue(value)}
      className={clsx(
        '-mb-px h-11 cursor-pointer border-b-[3px] px-4 text-[15px]',
        selected ? 'border-brand-700 text-ink font-semibold' : 'text-muted hover:text-ink border-transparent',
      )}
    >
      {children}
    </button>
  );
};

const Panel = ({ value, children }) => {
  const ctx = useContext(TabsContext);
  if (ctx.value !== value) return null;
  return (
    <div
      role="tabpanel"
      id={`${ctx.baseId}-panel-${value}`}
      aria-labelledby={`${ctx.baseId}-tab-${value}`}
      tabIndex={0}
      className="pt-5"
    >
      {children}
    </div>
  );
};

Tabs.List = List;
Tabs.Tab = Tab;
Tabs.Panel = Panel;

export default Tabs;
