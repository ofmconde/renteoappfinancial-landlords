import React, { useState } from 'react';
import { Plus, Trash2, Download, Calculator, MessageSquare } from 'lucide-react';

const RenteoStatementGenerator = () => {
  const [propertyId, setPropertyId] = useState('CUBO-508');
  const [period, setPeriod] = useState('ENERO 2026');
  const [reservations, setReservations] = useState([
    {
      id: 1,
      codigo: 'HMA5CPJP48',
      checkIn: '2026-01-02',
      checkOut: '2026-01-06',
      tarifa: 243810,
      limpieza: 110000,
      tipo: 'Normal',
      mesPago: 'febrero 26'
    }
  ]);
  
  const [serviceFees, setServiceFees] = useState({
    renteoPercent: 19,
    airbnbPercent: 3,
    usdConversionPercent: 2.56
  });

  const [totalDaysInMonth, setTotalDaysInMonth] = useState(31);
  const [overallRating, setOverallRating] = useState(4.63);
  const [comments, setComments] = useState('');
  
  // Configuración de pago en USD
  const [usdPayment, setUsdPayment] = useState({
    enabled: false,
    exchangeRate: 4200
  });

  // Gastos adicionales opcionales
  const [additionalExpenses, setAdditionalExpenses] = useState({
    ajustes: 0,
    comprasInsumos: 0,
    serviciosPublicos: 0,
    administracion: 0,
    credito: 0
  });

  const calculateNights = (checkIn, checkOut) => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  };

  const addReservation = () => {
    setReservations([...reservations, {
      id: Date.now(),
      codigo: '',
      checkIn: '',
      checkOut: '',
      tarifa: 0,
      limpieza: 110000,
      tipo: 'Normal',
      mesPago: 'febrero 26'
    }]);
  };

  const updateReservation = (id, field, value) => {
    setReservations(reservations.map(r => 
      r.id === id ? { ...r, [field]: value } : r
    ));
  };

  const deleteReservation = (id) => {
    setReservations(reservations.filter(r => r.id !== id));
  };

  const updateAdditionalExpense = (field, value) => {
    setAdditionalExpenses({
      ...additionalExpenses,
      [field]: Number(value) || 0
    });
  };

  // Cálculos principales
  const calculations = () => {
    const totalTarifa = reservations.reduce((sum, r) => sum + Number(r.tarifa || 0), 0);
    const totalLimpieza = reservations.reduce((sum, r) => sum + Number(r.limpieza || 0), 0);
    const totalNoches = reservations.reduce((sum, r) => sum + calculateNights(r.checkIn, r.checkOut), 0);
    
    const ingresosAlquileres = totalTarifa;
    const ingresosLimpieza = totalLimpieza;
    const totalCreditos = ingresosAlquileres + ingresosLimpieza;
    
    const gastosLimpieza = totalLimpieza;
    const gastoRenteo = totalCreditos * (serviceFees.renteoPercent / 100);
    const gastoAirbnb = ingresosAlquileres * (serviceFees.airbnbPercent / 100);
    const gastoProcesamiento = totalCreditos * (serviceFees.usdConversionPercent / 100);
    
    // Sumar gastos adicionales
    const totalAdditionalExpenses = Object.values(additionalExpenses).reduce((sum, val) => sum + val, 0);
    
    const totalDebitos = gastosLimpieza + gastoRenteo + gastoAirbnb + gastoProcesamiento + totalAdditionalExpenses;
    const totalConsignar = totalCreditos - totalDebitos;
    
    // Métricas de desempeño
    const adr = totalNoches > 0 ? ingresosAlquileres / totalNoches : 0;
    const occupancy = totalDaysInMonth > 0 ? (totalNoches / totalDaysInMonth) * 100 : 0;
    const noi = totalCreditos > 0 ? (totalConsignar / totalCreditos) * 100 : 0;
    
    // Conversión a USD si está habilitada
    const totalConsignarUSD = usdPayment.enabled ? totalConsignar / usdPayment.exchangeRate : 0;
    
    return {
      totalTarifa,
      totalLimpieza,
      totalNoches,
      ingresosAlquileres,
      ingresosLimpieza,
      totalCreditos,
      gastosLimpieza,
      gastoRenteo,
      gastoAirbnb,
      gastoProcesamiento,
      totalDebitos,
      totalConsignar,
      totalConsignarUSD,
      adr,
      occupancy,
      noi,
      totalAdditionalExpenses
    };
  };

  const calc = calculations();

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 2
    }).format(value);
  };

  const formatUSD = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(value);
  };

  const generatePDF = () => {
    const printWindow = window.open('', '_blank');
    const calc = calculations();
    
    // Calculate running balance for each line
    let balance = calc.ingresosAlquileres;
    
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Estado de Cuenta ${propertyId} - ${period}</title>
  <style>
    @page { 
      margin: 1.5cm 2cm; 
      size: letter;
    }
    
    body {
      font-family: 'Helvetica Neue', Arial, sans-serif;
      font-size: 10.5px;
      line-height: 1.5;
      color: #1a1a1a;
      margin: 0;
      padding: 0;
    }
    
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 25px;
      padding-bottom: 15px;
      border-bottom: 3px solid #2563eb;
    }
    
    .logo-section {
      display: flex;
      align-items: center;
    }
    
    .logo {
      font-size: 32px;
      font-weight: 700;
      color: #2563eb;
      letter-spacing: -1px;
    }
    
    .header-info {
      text-align: right;
    }
    
    .property-id {
      font-size: 18px;
      font-weight: 700;
      color: #1a1a1a;
      margin-bottom: 4px;
    }
    
    .period {
      font-size: 14px;
      color: #6b7280;
      font-weight: 500;
    }
    
    .section-title {
      font-size: 13px;
      font-weight: 700;
      color: #1f2937;
      margin: 25px 0 12px 0;
      padding: 8px 12px;
      background: linear-gradient(to right, #eff6ff, #ffffff);
      border-left: 4px solid #2563eb;
    }
    
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 20px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }
    
    th {
      background: linear-gradient(to bottom, #3b82f6, #2563eb);
      color: white;
      font-weight: 600;
      padding: 10px 8px;
      text-align: left;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    td {
      padding: 9px 8px;
      border-bottom: 1px solid #e5e7eb;
      font-size: 10.5px;
    }
    
    tr:nth-child(even) td {
      background-color: #f9fafb;
    }
    
    tr:hover td {
      background-color: #eff6ff;
    }
    
    .right {
      text-align: right;
      font-family: 'Courier New', monospace;
      font-weight: 500;
    }
    
    .center {
      text-align: center;
    }
    
    .total-row {
      font-weight: 700;
      background: linear-gradient(to right, #dbeafe, #e0f2fe) !important;
      border-top: 2px solid #3b82f6;
      border-bottom: 2px solid #3b82f6;
    }
    
    .total-row td {
      padding: 12px 8px;
      font-size: 11px;
    }
    
    .performance-box {
      float: right;
      border: 2px solid #2563eb;
      padding: 15px;
      margin-left: 25px;
      margin-top: -5px;
      background: linear-gradient(to bottom, #ffffff, #f0f9ff);
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(37, 99, 235, 0.1);
      min-width: 220px;
    }
    
    .performance-title {
      font-weight: 700;
      text-align: center;
      margin-bottom: 12px;
      border-bottom: 2px solid #2563eb;
      padding-bottom: 6px;
      color: #1e40af;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .performance-row {
      display: flex;
      justify-content: space-between;
      padding: 6px 0;
      border-bottom: 1px solid #dbeafe;
      font-size: 10.5px;
    }
    
    .performance-row:last-child {
      border-bottom: none;
    }
    
    .performance-label {
      font-weight: 600;
      color: #374151;
    }
    
    .performance-value {
      font-weight: 700;
      color: #2563eb;
      font-family: 'Courier New', monospace;
    }
    
    .summary-table {
      margin-top: 20px;
      width: 100%;
    }
    
    .summary-table th {
      background: linear-gradient(to bottom, #1e40af, #1e3a8a);
    }
    
    .balance-column {
      background-color: #fef3c7;
      font-weight: 600;
    }
    
    .final-totals {
      margin-top: 30px;
      border: 3px solid #2563eb;
      border-radius: 8px;
      padding: 20px;
      background: linear-gradient(to bottom, #ffffff, #eff6ff);
    }
    
    .final-total-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid #bfdbfe;
      font-size: 12px;
    }
    
    .final-total-row:last-child {
      border-bottom: none;
      padding-top: 15px;
      margin-top: 10px;
      border-top: 3px double #2563eb;
    }
    
    .final-label {
      font-weight: 600;
      color: #1f2937;
    }
    
    .final-amount {
      font-weight: 700;
      font-size: 15px;
      font-family: 'Courier New', monospace;
    }
    
    .amount-credit {
      color: #059669;
    }
    
    .amount-debit {
      color: #dc2626;
    }
    
    .amount-final {
      color: #2563eb;
      font-size: 18px;
    }
    
    .usd-info {
      font-style: italic;
      color: #6b7280;
      font-size: 11px;
    }
    
    .comments-section {
      margin-top: 25px;
      padding: 15px;
      background-color: #fffbeb;
      border-left: 4px solid #f59e0b;
      border-radius: 4px;
    }
    
    .comments-title {
      font-weight: 700;
      color: #92400e;
      margin-bottom: 8px;
      font-size: 11px;
      text-transform: uppercase;
    }
    
    .comments-text {
      color: #78350f;
      line-height: 1.6;
      font-size: 10px;
      white-space: pre-wrap;
    }
    
    @media print {
      body { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
      .performance-box { page-break-inside: avoid; }
      table { page-break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo-section">
      <img src="/renteo-logo.svg" alt="Renteo" style="height: 50px; max-width: 250px;" />
    </div>
    <div class="header-info">
      <div class="property-id">INMUEBLE ${propertyId}</div>
      <div class="period">PERÍODO ${period}</div>
    </div>
  </div>
  
  <div class="section-title">📋 LIQUIDACIÓN PERÍODO ACTUAL</div>
  
  <table>
    <thead>
      <tr>
        <th>Código reserva</th>
        <th>Check-in</th>
        <th>Check-out</th>
        <th class="right">Tarifa COP</th>
        <th class="right">Limpieza COP</th>
        <th class="center">Noches</th>
        <th>Tipo</th>
        <th>Mes pago</th>
      </tr>
    </thead>
    <tbody>
      ${reservations.map(r => `
        <tr>
          <td><strong>${r.codigo}</strong></td>
          <td>${new Date(r.checkIn).toLocaleDateString('es-CO', {day: '2-digit', month: '2-digit', year: 'numeric'})}</td>
          <td>${new Date(r.checkOut).toLocaleDateString('es-CO', {day: '2-digit', month: '2-digit', year: 'numeric'})}</td>
          <td class="right">${formatCurrency(r.tarifa)}</td>
          <td class="right">${formatCurrency(r.limpieza)}</td>
          <td class="center"><strong>${calculateNights(r.checkIn, r.checkOut)}</strong></td>
          <td>${r.tipo}</td>
          <td>${r.mesPago}</td>
        </tr>
      `).join('')}
      <tr class="total-row">
        <td colspan="3"><strong>TOTAL PERÍODO</strong></td>
        <td class="right">${formatCurrency(calc.totalTarifa)}</td>
        <td class="right">${formatCurrency(calc.totalLimpieza)}</td>
        <td class="center">${calc.totalNoches}</td>
        <td colspan="2"></td>
      </tr>
    </tbody>
  </table>

  <div class="performance-box">
    <div class="performance-title">Desempeño</div>
    <div class="performance-row">
      <span class="performance-label">ADR</span>
      <span class="performance-value">${formatCurrency(calc.adr)}</span>
    </div>
    <div class="performance-row">
      <span class="performance-label">Occupancy</span>
      <span class="performance-value">${calc.occupancy.toFixed(2)}%</span>
    </div>
    <div class="performance-row">
      <span class="performance-label">Overall Rating</span>
      <span class="performance-value">${overallRating.toFixed(2)}/5.0</span>
    </div>
    <div class="performance-row">
      <span class="performance-label">NOI</span>
      <span class="performance-value">${calc.noi.toFixed(2)}%</span>
    </div>
    <div class="performance-row">
      <span class="performance-label">Cancellation</span>
      <span class="performance-value">0.00%</span>
    </div>
  </div>

  <div class="section-title">💰 RESUMEN FINANCIERO</div>
  
  <table class="summary-table">
    <thead>
      <tr>
        <th style="width: 45%">Concepto</th>
        <th class="right" style="width: 18%">Créditos</th>
        <th class="right" style="width: 18%">Débitos</th>
        <th class="right balance-column" style="width: 19%">Saldo</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Ingresos recibidos por alquileres</strong></td>
        <td class="right">${formatCurrency(calc.ingresosAlquileres)}</td>
        <td class="right">-</td>
        <td class="right balance-column">${formatCurrency(calc.ingresosAlquileres)}</td>
      </tr>
      <tr>
        <td><strong>Ingresos recibidos por tarifa de limpieza</strong></td>
        <td class="right">${formatCurrency(calc.ingresosLimpieza)}</td>
        <td class="right">-</td>
        <td class="right balance-column">${formatCurrency(calc.totalCreditos)}</td>
      </tr>
      <tr>
        <td><strong>Gastos - Servicios de limpieza</strong></td>
        <td class="right">-</td>
        <td class="right">${formatCurrency(calc.gastosLimpieza)}</td>
        <td class="right balance-column">${formatCurrency(calc.totalCreditos - calc.gastosLimpieza)}</td>
      </tr>
      ${additionalExpenses.ajustes > 0 ? `
      <tr>
        <td><strong>Gastos - Ajustes</strong></td>
        <td class="right">-</td>
        <td class="right">${formatCurrency(additionalExpenses.ajustes)}</td>
        <td class="right balance-column">${formatCurrency(calc.totalCreditos - calc.gastosLimpieza - additionalExpenses.ajustes)}</td>
      </tr>` : ''}
      ${additionalExpenses.comprasInsumos > 0 ? `
      <tr>
        <td><strong>Gastos - Compras e insumos</strong></td>
        <td class="right">-</td>
        <td class="right">${formatCurrency(additionalExpenses.comprasInsumos)}</td>
        <td class="right balance-column">${formatCurrency(calc.totalCreditos - calc.gastosLimpieza - (additionalExpenses.ajustes || 0) - additionalExpenses.comprasInsumos)}</td>
      </tr>` : ''}
      ${additionalExpenses.serviciosPublicos > 0 ? `
      <tr>
        <td><strong>Gastos - Pago de servicios públicos</strong></td>
        <td class="right">-</td>
        <td class="right">${formatCurrency(additionalExpenses.serviciosPublicos)}</td>
        <td class="right balance-column">${formatCurrency(calc.totalCreditos - calc.gastosLimpieza - (additionalExpenses.ajustes || 0) - (additionalExpenses.comprasInsumos || 0) - additionalExpenses.serviciosPublicos)}</td>
      </tr>` : ''}
      ${additionalExpenses.administracion > 0 ? `
      <tr>
        <td><strong>Gastos - Pago de administración</strong></td>
        <td class="right">-</td>
        <td class="right">${formatCurrency(additionalExpenses.administracion)}</td>
        <td class="right balance-column">${formatCurrency(calc.totalCreditos - calc.gastosLimpieza - (additionalExpenses.ajustes || 0) - (additionalExpenses.comprasInsumos || 0) - (additionalExpenses.serviciosPublicos || 0) - additionalExpenses.administracion)}</td>
      </tr>` : ''}
      ${additionalExpenses.credito > 0 ? `
      <tr>
        <td><strong>Gastos - Pago de crédito</strong></td>
        <td class="right">-</td>
        <td class="right">${formatCurrency(additionalExpenses.credito)}</td>
        <td class="right balance-column">${formatCurrency(calc.totalCreditos - calc.gastosLimpieza - (additionalExpenses.ajustes || 0) - (additionalExpenses.comprasInsumos || 0) - (additionalExpenses.serviciosPublicos || 0) - (additionalExpenses.administracion || 0) - additionalExpenses.credito)}</td>
      </tr>` : ''}
      <tr>
        <td><strong>Gastos - Tarifa de Servicio Renteo (IVA incl.)</strong></td>
        <td class="right">-</td>
        <td class="right">${formatCurrency(calc.gastoRenteo)}</td>
        <td class="right balance-column">${formatCurrency(calc.totalCreditos - calc.gastosLimpieza - calc.totalAdditionalExpenses - calc.gastoRenteo)}</td>
      </tr>
      <tr>
        <td><strong>Gastos - Tarifa de Servicio Airbnb</strong></td>
        <td class="right">-</td>
        <td class="right">${formatCurrency(calc.gastoAirbnb)}</td>
        <td class="right balance-column">${formatCurrency(calc.totalCreditos - calc.gastosLimpieza - calc.totalAdditionalExpenses - calc.gastoRenteo - calc.gastoAirbnb)}</td>
      </tr>
      <tr>
        <td><strong>Gastos de Procesamiento - USD to COP</strong></td>
        <td class="right">-</td>
        <td class="right">${formatCurrency(calc.gastoProcesamiento)}</td>
        <td class="right balance-column">${formatCurrency(calc.totalConsignar)}</td>
      </tr>
    </tbody>
  </table>

  <div style="clear: both;"></div>

  <div class="final-totals">
    <div class="final-total-row">
      <span class="final-label">Total Créditos</span>
      <span class="final-amount amount-credit">${formatCurrency(calc.totalCreditos)}</span>
      ${usdPayment.enabled ? `<span class="usd-info">TRM: ${formatCurrency(usdPayment.exchangeRate)}</span>` : '<span class="usd-info">-</span>'}
    </div>
    <div class="final-total-row">
      <span class="final-label">Total Débitos</span>
      <span class="final-amount amount-debit">${formatCurrency(calc.totalDebitos)}</span>
      <span class="usd-info">-</span>
    </div>
    <div class="final-total-row">
      <span class="final-label" style="font-size: 15px;">💵 Total a Consignar</span>
      <span class="final-amount amount-final">${formatCurrency(calc.totalConsignar)}</span>
      ${usdPayment.enabled ? `<span class="usd-info" style="font-weight: 700; color: #059669;">${formatUSD(calc.totalConsignarUSD)}</span>` : '<span class="usd-info">-</span>'}
    </div>
  </div>

  ${comments ? `
  <div class="comments-section">
    <div class="comments-title">📝 Comentarios</div>
    <div class="comments-text">${comments}</div>
  </div>` : ''}

  <div style="margin-top: 40px; text-align: center; color: #9ca3af; font-size: 9px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
    Estado de cuenta generado automáticamente · ${new Date().toLocaleString('es-CO')}
  </div>
</body>
</html>
    `;
    
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    
    setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-xl p-6 mb-6 border-t-4 border-blue-600">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Generador de Estados de Cuenta</h1>
              <p className="text-gray-600 mt-2">Sistema completo de facturación Renteo</p>
            </div>
            <div className="text-right">
              <img src="/renteo-logo.svg" alt="Renteo" className="h-12" />
            </div>
          </div>

          {/* Configuración General */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">ID Inmueble</label>
              <input
                type="text"
                value={propertyId}
                onChange={(e) => setPropertyId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Período</label>
              <input
                type="text"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Días del mes</label>
              <input
                type="number"
                value={totalDaysInMonth}
                onChange={(e) => setTotalDaysInMonth(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Overall Rating</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="5"
                value={overallRating}
                onChange={(e) => setOverallRating(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Pago en USD */}
          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between mb-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={usdPayment.enabled}
                  onChange={(e) => setUsdPayment({...usdPayment, enabled: e.target.checked})}
                  className="w-5 h-5 text-green-600 rounded focus:ring-green-500"
                />
                <span className="font-semibold text-green-900">💵 Pago en USD</span>
              </label>
              {usdPayment.enabled && (
                <div className="flex items-center gap-2">
                  <label className="text-sm font-medium text-green-900">Tasa de cambio (TRM):</label>
                  <input
                    type="number"
                    value={usdPayment.exchangeRate}
                    onChange={(e) => setUsdPayment({...usdPayment, exchangeRate: Number(e.target.value)})}
                    className="w-32 px-3 py-1 border border-green-300 rounded-lg text-sm"
                  />
                  <span className="text-sm text-green-700">COP/USD</span>
                </div>
              )}
            </div>
            {usdPayment.enabled && (
              <div className="text-sm text-green-800 bg-green-100 p-2 rounded">
                ✓ El total a consignar se mostrará en COP y USD en el PDF
              </div>
            )}
          </div>

          {/* Configuración de Tarifas de Servicio */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-blue-900 mb-3">⚙️ Configuración de Tarifas de Servicio</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-blue-900 mb-2">Renteo (% IVA inc.)</label>
                <input
                  type="number"
                  step="0.01"
                  value={serviceFees.renteoPercent}
                  onChange={(e) => setServiceFees({...serviceFees, renteoPercent: Number(e.target.value)})}
                  className="w-full px-3 py-2 border border-blue-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-blue-900 mb-2">Airbnb (%)</label>
                <input
                  type="number"
                  step="0.01"
                  value={serviceFees.airbnbPercent}
                  onChange={(e) => setServiceFees({...serviceFees, airbnbPercent: Number(e.target.value)})}
                  className="w-full px-3 py-2 border border-blue-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-blue-900 mb-2">Procesamiento USD (%)</label>
                <input
                  type="number"
                  step="0.01"
                  value={serviceFees.usdConversionPercent}
                  onChange={(e) => setServiceFees({...serviceFees, usdConversionPercent: Number(e.target.value)})}
                  className="w-full px-3 py-2 border border-blue-300 rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Gastos Adicionales */}
        <div className="bg-white rounded-xl shadow-xl p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">💰 Gastos Adicionales Opcionales</h2>
          <div className="grid grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ajustes</label>
              <input
                type="number"
                value={additionalExpenses.ajustes}
                onChange={(e) => updateAdditionalExpense('ajustes', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Compras e insumos</label>
              <input
                type="number"
                value={additionalExpenses.comprasInsumos}
                onChange={(e) => updateAdditionalExpense('comprasInsumos', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Servicios públicos</label>
              <input
                type="number"
                value={additionalExpenses.serviciosPublicos}
                onChange={(e) => updateAdditionalExpense('serviciosPublicos', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Administración</label>
              <input
                type="number"
                value={additionalExpenses.administracion}
                onChange={(e) => updateAdditionalExpense('administracion', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pago de crédito</label>
              <input
                type="number"
                value={additionalExpenses.credito}
                onChange={(e) => updateAdditionalExpense('credito', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="0"
              />
            </div>
          </div>
          {calc.totalAdditionalExpenses > 0 && (
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <span className="font-semibold text-yellow-900">Total gastos adicionales: </span>
              <span className="text-yellow-700 font-bold">{formatCurrency(calc.totalAdditionalExpenses)}</span>
            </div>
          )}
        </div>

        {/* Comentarios */}
        <div className="bg-white rounded-xl shadow-xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <MessageSquare className="text-amber-600" size={24} />
            <h2 className="text-xl font-bold text-gray-800">Comentarios / Notas</h2>
          </div>
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="Agrega comentarios, notas o aclaraciones que aparecerán en el PDF..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
            rows="4"
          />
        </div>

        {/* Reservaciones */}
        <div className="bg-white rounded-xl shadow-xl p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">📅 Reservaciones</h2>
            <button
              onClick={addReservation}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-md"
            >
              <Plus size={20} />
              Agregar Reserva
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Código</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Check-in</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Check-out</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Tarifa (COP)</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Limpieza (COP)</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold">Noches</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Tipo</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Mes pago</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {reservations.map((r, idx) => (
                  <tr key={r.id} className={`border-b border-gray-200 hover:bg-blue-50 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={r.codigo}
                        onChange={(e) => updateReservation(r.id, 'codigo', e.target.value)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                        placeholder="HMA5CPJP48"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="date"
                        value={r.checkIn}
                        onChange={(e) => updateReservation(r.id, 'checkIn', e.target.value)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="date"
                        value={r.checkOut}
                        onChange={(e) => updateReservation(r.id, 'checkOut', e.target.value)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        value={r.tarifa}
                        onChange={(e) => updateReservation(r.id, 'tarifa', Number(e.target.value))}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-right"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        value={r.limpieza}
                        onChange={(e) => updateReservation(r.id, 'limpieza', Number(e.target.value))}
                        className="w-full px-2 py-2 border border-gray-300 rounded text-sm text-right"
                      />
                    </td>
                    <td className="px-4 py-3 text-center font-semibold text-blue-600">
                      {calculateNights(r.checkIn, r.checkOut)}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={r.tipo}
                        onChange={(e) => updateReservation(r.id, 'tipo', e.target.value)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      >
                        <option>Normal</option>
                        <option>Promoción</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={r.mesPago}
                        onChange={(e) => updateReservation(r.id, 'mesPago', e.target.value)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => deleteReservation(r.id)}
                        className="text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Resumen y Métricas */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Resumen Financiero */}
          <div className="bg-white rounded-xl shadow-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Calculator className="text-blue-600" size={24} />
              <h2 className="text-xl font-bold text-gray-800">Resumen Financiero</h2>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b">
                <span className="font-medium text-gray-700">Total Créditos:</span>
                <span className="font-bold text-green-600">{formatCurrency(calc.totalCreditos)}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-medium text-gray-700">Total Débitos:</span>
                <span className="font-bold text-red-600">{formatCurrency(calc.totalDebitos)}</span>
              </div>
              <div className="flex justify-between py-3 border-b-2 border-gray-400 bg-blue-50 px-3 rounded">
                <span className="font-bold text-gray-900 text-lg">Total a Consignar:</span>
                <span className="font-bold text-blue-600 text-xl">{formatCurrency(calc.totalConsignar)}</span>
              </div>
              {usdPayment.enabled && (
                <div className="flex justify-between py-2 bg-green-50 px-3 rounded">
                  <span className="font-semibold text-green-900">💵 En USD (TRM {formatCurrency(usdPayment.exchangeRate)}):</span>
                  <span className="font-bold text-green-700 text-lg">{formatUSD(calc.totalConsignarUSD)}</span>
                </div>
              )}
            </div>

            <div className="mt-6 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>• Ingresos por alquileres:</span>
                <span>{formatCurrency(calc.ingresosAlquileres)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>• Ingresos por limpieza:</span>
                <span>{formatCurrency(calc.ingresosLimpieza)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>• Gastos de limpieza:</span>
                <span>{formatCurrency(calc.gastosLimpieza)}</span>
              </div>
              {calc.totalAdditionalExpenses > 0 && (
                <div className="flex justify-between text-gray-600">
                  <span>• Gastos adicionales:</span>
                  <span>{formatCurrency(calc.totalAdditionalExpenses)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>• Tarifa Renteo ({serviceFees.renteoPercent}%):</span>
                <span>{formatCurrency(calc.gastoRenteo)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>• Tarifa Airbnb ({serviceFees.airbnbPercent}%):</span>
                <span>{formatCurrency(calc.gastoAirbnb)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>• Procesamiento USD ({serviceFees.usdConversionPercent}%):</span>
                <span>{formatCurrency(calc.gastoProcesamiento)}</span>
              </div>
            </div>
          </div>

          {/* Métricas de Desempeño */}
          <div className="bg-white rounded-xl shadow-xl p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">📊 Desempeño</h2>
            
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">ADR (Average Daily Rate)</div>
                <div className="text-2xl font-bold text-blue-700">{formatCurrency(calc.adr)}</div>
              </div>
              
              <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Occupancy</div>
                <div className="text-2xl font-bold text-green-700">{calc.occupancy.toFixed(2)}%</div>
                <div className="text-xs text-gray-500 mt-1">{calc.totalNoches} de {totalDaysInMonth} noches</div>
              </div>
              
              <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">NOI (Net Operating Income)</div>
                <div className="text-2xl font-bold text-purple-700">{calc.noi.toFixed(2)}%</div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-yellow-50 p-3 rounded-lg text-center">
                  <div className="text-xs text-gray-600 mb-1">Overall Rating</div>
                  <div className="text-lg font-bold text-yellow-600">{overallRating.toFixed(2)}/5.0</div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg text-center">
                  <div className="text-xs text-gray-600 mb-1">Cancellation Rate</div>
                  <div className="text-lg font-bold text-gray-700">0.00%</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Botón de Generar PDF */}
        <div className="bg-white rounded-xl shadow-xl p-6">
          <button
            onClick={generatePDF}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition text-lg font-semibold shadow-lg hover:shadow-xl"
          >
            <Download size={24} />
            Generar PDF del Estado de Cuenta
          </button>
          <p className="text-center text-gray-600 text-sm mt-3">
            Se abrirá una ventana de impresión. Selecciona "Guardar como PDF" para descargar el documento.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RenteoStatementGenerator;