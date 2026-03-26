import React, { useState, useEffect, useRef } from 'react';
import toast from 'react-hot-toast';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { validateTicket } from '../apis/connectors/validateTicket';

export default function ValidateTicket() {
  const [ticketId, setTicketId] = useState('');
  const [method, setMethod] = useState('MANUAL');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [scanning, setScanning] = useState(false);
  const scannerRef = useRef(null);

  useEffect(() => {
    if (scanning) {
      scannerRef.current = new Html5QrcodeScanner('qr-reader', { fps: 10, qrbox: 250 }, false);
      scannerRef.current.render(
        (decodedText) => {
          scannerRef.current.clear();
          setScanning(false);
          setTicketId(decodedText);
          setMethod('QR_CODE');
          toast.success('QR scanned!');
        },
        () => {}
      );
    }
    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(() => {});
      }
    };
  }, [scanning]);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!ticketId.trim()) { toast.error('Enter a ticket ID'); return; }
    setLoading(true);
    setResult(null);
    try {
      const data = await validateTicket(ticketId.trim(), method);
      setResult(data);
      toast.success('Ticket validated successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Validation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 mt-10">
      <h1 className="text-3xl font-bold mb-6">Validate Ticket</h1>
      <form onSubmit={(e) => { e.preventDefault(); handleSubmit(e); }} className="bg-white rounded-lg shadow-md p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Ticket ID</label>
          <input
            type="text"
            value={ticketId}
            onChange={(e) => setTicketId(e.target.value)}
            placeholder="Enter ticket ID"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Method</label>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="MANUAL">MANUAL</option>
            <option value="QR_CODE">QR_CODE</option>
          </select>
        </div>
        <button
          type="button"
          onClick={() => setScanning((prev) => !prev)}
          className="w-full bg-gray-700 text-white py-2 rounded hover:bg-gray-800"
        >
          {scanning ? '⏹ Stop Scanner' : '📷 Scan QR with Camera'}
        </button>
        {scanning && <div id="qr-reader" className="w-full" />}
        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Validating...' : 'Validate'}
        </button>
      </form>

      {result && (
        <div className="mt-6 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-3">Result</h2>
          <pre className="bg-gray-50 rounded p-4 text-sm overflow-auto">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
