import React, { useRef, useEffect, useCallback, useMemo } from 'react';
import { useCart } from '../context/useCart.js';
import './InvoiceModal.css';

const InvoiceModal = ({ open, onClose }) => {
  const { items, totals, generateInvoiceData, clear } = useCart();
  const printableRef = useRef(null);
  const closeBtnRef = useRef(null);

  const safeClose = useCallback(() => {
    if (typeof onClose === 'function') onClose();
  }, [onClose]);

  const inr = useMemo(() => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }), []);

  const handlePrint = () => {
    // Open new window for print content
    const w = window.open('', 'PRINT', 'height=650,width=900');
    if (!w) return;
    w.document.write(`<html><head><title>${invoice.id}</title>`);
    w.document.write('<style>body{font-family:Arial,Helvetica,sans-serif;padding:28px;color:#111;} h1{font-size:24px;margin:0 0 4px;} h2{font-size:14px;margin:0 0 16px;letter-spacing:1px;text-transform:uppercase;color:#555;} .header-row{display:flex;justify-content:space-between;align-items:flex-start;gap:32px;margin-bottom:16px;} .company-block{max-width:320px;} .company-name{font-size:20px;font-weight:700;letter-spacing:.5px;margin:0 0 4px;} .company-meta{font-size:12px;line-height:1.35;margin:0 0 2px;} .invoice-meta{font-size:12px;line-height:1.4;margin:0;} .divider{height:2px;background:#222;margin:16px 0;} table{width:100%;border-collapse:collapse;font-size:12px;} th{background:#222;color:#fff;font-weight:600;} th,td{border:1px solid #bbb;padding:6px 8px;text-align:left;vertical-align:top;} tbody tr:nth-child(even){background:#f6f6f6;} tfoot td{font-weight:600;} .right{text-align:right;} .totals-row td{font-size:13px;} .grand td{font-size:14px;font-weight:700;background:#222;color:#fff;} .notes{font-size:11px;margin-top:28px;color:#444;} @media print{@page{margin:15mm;} body{padding:0;} .no-print{display:none !important;}} </style>');
    w.document.write('</head><body>');
    w.document.write(printableRef.current.innerHTML);
    w.document.write('</body></html>');
    w.document.close();
    w.focus();
    w.print();
  };
  // Ensure hooks (including this effect) are always invoked; internal logic guards on 'open'
  useEffect(() => {
    if (!open) return; // do nothing if closed
    const onKey = (e) => {
      if (e.key === 'Escape') safeClose();
      if (e.key === 'Tab') {
        // rudimentary focus trap inside modal
        const focusables = Array.from(document.querySelectorAll('.invoice-modal button, .invoice-modal [href], .invoice-modal input'))
          .filter(el => !el.hasAttribute('disabled'));
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          last.focus();
          e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === last) {
          first.focus();
          e.preventDefault();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    // focus the close button for accessibility when opened
    if (closeBtnRef.current) closeBtnRef.current.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [open, safeClose]);

  if (!open) return null;

  const invoice = generateInvoiceData();

  return (
    <div className="invoice-modal-overlay fade-in" role="dialog" aria-modal="true" aria-labelledby="invoice-title" onClick={safeClose}>
      <div className="invoice-modal scale-in" onClick={e => e.stopPropagation()}>
  <div ref={printableRef}>
            <div className="header-row print-only">
              <div className="company-block">
              <p className="company-name" style={{margin:'0 0 4px',fontWeight:700,fontSize:'20px'}}>SDQ Electronics Pvt Ltd</p>
              <p className="company-meta" style={{margin:0}}>123 Silicon Avenue, Tech Park Phase 2</p>
              <p className="company-meta" style={{margin:0}}>Chennai, TN 600042, India</p>
              <p className="company-meta" style={{margin:0}}>GSTIN: 22ABCDE1234F1Z5</p>
              <p className="company-meta" style={{margin:0}}>Phone: +91 98765 43210</p>
              <p className="company-meta" style={{margin:0}}>Email: billing@sdqelectronics.example</p>
            </div>
              <div className="invoice-meta-block">
                <h1 style={{margin:'0 0 4px'}}>Invoice</h1>
              <p style={{margin:'0 0 6px',fontSize:'12px',letterSpacing:'1px',textTransform:'uppercase',color:'var(--text-dim,#888)'}}>Official Tax Document</p>
              <p className="invoice-meta" style={{margin:'2px 0',fontSize:'12px'}}><strong>ID:</strong> {invoice.id}</p>
              <p className="invoice-meta" style={{margin:'2px 0',fontSize:'12px'}}><strong>Date:</strong> {invoice.date}</p>
              <p className="invoice-meta" style={{margin:'6px 0 0',fontSize:'11px',color:'#555'}}>Payment Terms: Due on Receipt</p>
              <p className="invoice-meta" style={{margin:'2px 0',fontSize:'11px',color:'#555'}}>Currency: INR</p>
            </div>
          </div>
            {/* Accessible title for dialog (hidden visually but announced) */}
            <h1 id="invoice-title" className="visually-hidden">Invoice</h1>
            <button ref={closeBtnRef} className="invoice-close-btn secondary no-print" onClick={safeClose} aria-label="Close invoice modal">✕</button>
          <div className="divider" style={{height:'2px',background:'var(--border-color,#222)',margin:'0 0 16px'}} />
            <div className="table-responsive" role="region" aria-label="Invoice line items">
            <table>
            <thead>
              <tr>
                <th style={{width:'34%'}}>Item</th>
                <th style={{width:'14%'}}>SKU</th>
                <th style={{width:'10%'}}>Qty</th>
                <th style={{width:'18%'}}>Price</th>
                <th style={{width:'24%'}}>Total</th>
              </tr>
            </thead>
            <tbody>
              {items.map(i => (
                <tr key={i.id}>
                  <td>{i.name}</td>
                  <td>{i.sku}</td>
                  <td>{i.qty}</td>
                  <td>{inr.format(i.price)}</td>
                  <td>{inr.format(i.price * i.qty)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="totals-row">
                <td colSpan={4} className="right">Subtotal</td>
                <td>{inr.format(totals.subtotal)}</td>
              </tr>
              <tr className="totals-row">
                <td colSpan={4} className="right">Tax ({(totals.taxRate*100).toFixed(0)}%)</td>
                <td>{inr.format(totals.tax)}</td>
              </tr>
              <tr className="grand">
                <td colSpan={4} className="right">Grand Total</td>
                <td>{inr.format(totals.grand)}</td>
              </tr>
            </tfoot>
          </table>
            </div>
          <div className="notes" style={{fontSize:'11px',marginTop:'20px',color:'var(--text-dim,#666)'}}>
            <p style={{margin:'0 0 6px'}}>Thank you for your business. Please retain this document for your records.</p>
            <p style={{margin:0}}>If you have any questions about this invoice, contact <strong>accounts@sdqelectronics.example</strong>.</p>
          </div>
        </div>
        <div className="invoice-modal-actions no-print">
          <button onClick={handlePrint}>Print / Save PDF</button>
          <button onClick={() => { clear(); safeClose(); }}>Finish & Clear Cart</button>
          <button className="secondary" onClick={safeClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default InvoiceModal;
