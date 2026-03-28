import React, { useEffect } from 'react';

const CartSidebar = ({ isOpen, onClose, items = [] }) => {
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev || '';
      };
    }
    return () => {};
  }, [isOpen]);

  const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0,0,0,0.4)',
    zIndex: 1000,
  };

  const sidebarStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    height: '100vh',
    width: '320px',
    backgroundColor: '#fff',
    zIndex: 1001,
    transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
    transition: 'transform 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
  };

  return (
    <>
      {isOpen && <div style={overlayStyle} onClick={onClose} aria-hidden />}

      <aside role="dialog" aria-modal="true" aria-hidden={!isOpen} style={sidebarStyle}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottom: '1px solid #e6e6e6' }}>
          <strong>Cart</strong>
          <button onClick={onClose} aria-label="Close cart" style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer' }}>
            ×
          </button>
        </div>

        <div style={{ padding: 16, overflowY: 'auto', flex: 1 }}>
          {items.length === 0 ? (
            <p>No products in the cart.</p>
          ) : (
            <ul>
              {items.map((it) => (
                <li key={it.id}>{it.name}</li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </>
  );
};

export default CartSidebar;
