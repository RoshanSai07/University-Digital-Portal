import React, { useMemo, useState } from "react";
import { CANTEEN_DATA, FINANCIAL_RECORDS, STUDENTS } from "../../../mock/mockData";
import ActionOverlay from "../../../components/ui/ActionOverlay";

const Canteen = () => {
  const [cartMap, setCartMap] = useState({});
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isTopupOpen, setIsTopupOpen] = useState(false);
  const currentStudent = STUDENTS[0];

  const incrementItem = (itemId) => {
    setCartMap((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
  };

  const decrementItem = (itemId) => {
    setCartMap((prev) => {
      const nextQty = (prev[itemId] || 0) - 1;
      if (nextQty <= 0) {
        const { [itemId]: _removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [itemId]: nextQty };
    });
  };

  const groupedMenu = useMemo(() => {
    return CANTEEN_DATA.menu.reduce((group, item) => {
      if (!group[item.category]) group[item.category] = [];
      group[item.category].push(item);
      return group;
    }, {});
  }, []);

  const cartEntries = useMemo(() => {
    return CANTEEN_DATA.menu
      .filter((item) => cartMap[item.id] > 0)
      .map((item) => ({
        ...item,
        qty: cartMap[item.id],
        subtotal: cartMap[item.id] * item.price,
      }));
  }, [cartMap]);

  const cartItemsCount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.qty, 0),
    [cartEntries],
  );

  const total = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.subtotal, 0),
    [cartEntries],
  );

  return (
    <>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 space-y-12 pb-20">
        <div className="flex justify-between items-end mb-12 flex-wrap gap-6">
          <div>
            <h1 className="text-brand-navy font-serif text-[42px] font-semibold tracking-tight mb-2">
              Campus Canteen and Eateries
            </h1>
            <p className="text-slate-400 font-sans italic text-[14px]">
              Curated daily meals for {currentStudent.name}
            </p>
          </div>
          <div className="bg-brand-navy text-white p-8 rounded-sm shadow-sm shadow-brand-navy/20 text-center min-w-72">
            <p className="text-[12px] uppercase font-bold tracking-[0.15em] mb-2 opacity-60">Wallet Balance</p>
            <p className="text-[32px] font-serif font-bold tracking-tight">INR {FINANCIAL_RECORDS.balance.toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-sm p-5 flex justify-between items-center">
          <p className="text-slate-500 text-xs uppercase tracking-widest font-bold">Cart Units: {cartItemsCount}</p>
          <button
            onClick={() => setIsCheckoutOpen(true)}
            className="cursor-pointer bg-brand-maroon text-white px-6 py-2 text-xs uppercase tracking-widest font-bold rounded-sm disabled:opacity-50"
            disabled={cartItemsCount === 0}
          >
            Checkout | INR {total.toLocaleString()}
          </button>
        </div>

        <div className="grid grid-cols-12 gap-8 items-start">
          <div className="col-span-12 lg:col-span-8 space-y-10">
            {Object.entries(groupedMenu).map(([category, items]) => (
              <section key={category}>
                <h3 className="text-brand-maroon font-serif text-[22px] font-semibold mb-8 pb-4 border-b border-slate-50 uppercase tracking-widest leading-none">
                  {category}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                  {items.map((item) => (
                    <MenuCard
                      key={item.id}
                      item={item}
                      quantity={cartMap[item.id] || 0}
                      onIncrement={() => incrementItem(item.id)}
                      onDecrement={() => decrementItem(item.id)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="col-span-12 lg:col-span-4 space-y-8">
            <div className="bg-white p-8 border border-slate-100 shadow-sm rounded-sm">
              <h3 className="text-brand-maroon font-serif text-[20px] font-semibold mb-6">Service Hours</h3>
              <div className="space-y-4">
                {CANTEEN_DATA.serviceHours.map((slot) => (
                  <div key={slot.label} className="flex justify-between items-center py-3 border-t border-slate-50 text-[14px]">
                    <span className="text-slate-400 font-serif italic">{slot.label}</span>
                    <span className="text-brand-navy font-bold">{slot.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-brand-gold text-white p-8 rounded-sm shadow-sm shadow-brand-gold/10 border border-brand-gold/20">
              <h4 className="font-display font-bold text-[19px] uppercase tracking-widest mb-4">NFC Access Enabled</h4>
              <p className="text-[14px] opacity-80 leading-relaxed font-serif italic mb-7">
                Tap your student ID at any point-of-sale terminal for direct wallet payment.
              </p>
              <button
                onClick={() => setIsTopupOpen(true)}
                className="cursor-pointer w-full bg-white text-brand-navy font-display font-bold py-3 text-[12px] uppercase tracking-[0.15em]"
              >
                Top-up Wallet
              </button>
            </div>
          </div>
        </div>
      </div>

      {isCheckoutOpen ? (
        <ActionOverlay
          title="Canteen Checkout"
          subtitle="Review, adjust quantities, and confirm"
          onClose={() => setIsCheckoutOpen(false)}
        >
          <div className="space-y-5">
            {cartEntries.length === 0 ? (
              <p className="text-slate-400 text-sm italic">Your cart is empty. Add menu items to proceed.</p>
            ) : (
              <>
                <div className="space-y-3">
                  {cartEntries.map((entry) => (
                    <div key={entry.id} className="flex justify-between items-center border border-slate-100 bg-slate-50 p-3 gap-4">
                      <div className="min-w-0">
                        <p className="text-brand-navy text-sm font-medium truncate">{entry.title}</p>
                        <p className="text-slate-400 text-xs">INR {entry.price} each</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => decrementItem(entry.id)}
                          className="cursor-pointer w-7 h-7 border border-slate-300 text-slate-500 font-bold"
                        >
                          -
                        </button>
                        <span className="text-brand-navy font-bold text-sm w-4 text-center">{entry.qty}</span>
                        <button
                          onClick={() => incrementItem(entry.id)}
                          className="cursor-pointer w-7 h-7 border border-slate-300 text-slate-500 font-bold"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-brand-maroon font-bold text-sm whitespace-nowrap">INR {entry.subtotal}</span>
                    </div>
                  ))}
                </div>
                <p className="text-right font-serif text-[20px] font-semibold text-brand-navy">Total: INR {total.toLocaleString()}</p>
                <button
                  onClick={() => {
                    setCartMap({});
                    setIsCheckoutOpen(false);
                  }}
                  className="cursor-pointer w-full bg-brand-maroon text-white py-3 text-xs uppercase tracking-widest font-bold"
                >
                  Pay from Wallet
                </button>
              </>
            )}
          </div>
        </ActionOverlay>
      ) : null}

      {isTopupOpen ? (
        <ActionOverlay
          title="Wallet Top-up"
          subtitle="Quick top-up for canteen payments"
          onClose={() => setIsTopupOpen(false)}
        >
          <div className="space-y-4">
            <p className="text-slate-500 text-sm">Choose an amount to continue.</p>
            <div className="grid grid-cols-3 gap-3">
              {[500, 1000, 1500].map((amount) => (
                <button key={amount} onClick={() => setIsTopupOpen(false)} className="cursor-pointer border border-brand-navy/20 py-3 text-xs uppercase tracking-widest font-bold text-brand-navy hover:bg-brand-navy hover:text-white">
                  INR {amount}
                </button>
              ))}
            </div>
          </div>
        </ActionOverlay>
      ) : null}
    </>
  );
};

const MenuCard = ({ item, quantity, onIncrement, onDecrement }) => (
  <div className="bg-white p-8 border border-slate-100 shadow-sm rounded-sm group hover:border-brand-maroon/20 hover:shadow-sm transition-all flex flex-col justify-between min-h-[230px]">
    <div>
      <div className="flex justify-between items-start mb-4">
        <span className="px-3 py-1 bg-slate-50 text-slate-400 font-sans font-bold text-[9px] uppercase tracking-widest rounded-sm group-hover:bg-brand-maroon group-hover:text-white transition-all">
          {item.category}
        </span>
        <span className="text-brand-maroon font-serif font-bold text-[22px]">INR {item.price}</span>
      </div>
      <h4 className="text-brand-navy font-display font-semibold text-[18px] mb-3 group-hover:text-brand-maroon transition-colors">{item.title}</h4>
      <p className="text-slate-400 font-serif text-[14px] leading-relaxed italic">{item.desc}</p>
    </div>

    <div className="mt-6 flex justify-end">
      {quantity === 0 ? (
        <button
          onClick={onIncrement}
          className="cursor-pointer bg-brand-gold text-white px-5 py-2 rounded-sm text-[11px] font-display font-bold uppercase tracking-widest hover:translate-y-[-1px] active:scale-95 transition-all"
        >
          Add to Cart
        </button>
      ) : (
        <div className="flex items-center gap-3 border border-brand-gold/40 rounded-sm px-3 py-1.5 bg-brand-gold/5">
          <button onClick={onDecrement} className="cursor-pointer text-brand-maroon font-bold text-[16px] leading-none">-</button>
          <span className="text-brand-navy font-bold text-[13px] min-w-4 text-center">{quantity}</span>
          <button onClick={onIncrement} className="cursor-pointer text-brand-maroon font-bold text-[16px] leading-none">+</button>
        </div>
      )}
    </div>
  </div>
);

export default Canteen;
