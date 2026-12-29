import { useMemo, useState } from 'react';
import {
  SAMPLE_RATE_CONFIG,
  calculateSampleCharges,
  formatINR,
} from '../data/pricingData';
import './BrokerageCalculator.css';

const SEGMENTS = Object.values(SAMPLE_RATE_CONFIG);

const DEFAULT_VALUES = {
  buyPrice: '500',
  sellPrice: '520',
  quantity: '100',
};

function BrokerageCalculator({ segment: controlledSegment, onSegmentChange }) {
  const [internalSegment, setInternalSegment] = useState('delivery');
  const [buyPrice, setBuyPrice] = useState(DEFAULT_VALUES.buyPrice);
  const [sellPrice, setSellPrice] = useState(DEFAULT_VALUES.sellPrice);
  const [quantity, setQuantity] = useState(DEFAULT_VALUES.quantity);

  const segment = controlledSegment ?? internalSegment;
  const setSegment = onSegmentChange ?? setInternalSegment;

  const parsedBuy = buyPrice.trim() === '' ? NaN : Number(buyPrice);
  const parsedSell = sellPrice.trim() === '' ? NaN : Number(sellPrice);
  const parsedQty = quantity.trim() === '' ? NaN : Number(quantity);

  const validationError = useMemo(() => {
    if (
      !Number.isFinite(parsedBuy) ||
      !Number.isFinite(parsedSell) ||
      !Number.isFinite(parsedQty)
    ) {
      return 'Enter numeric values for buy price, sell price, and quantity.';
    }
    if (parsedBuy < 0 || parsedSell < 0) {
      return 'Prices cannot be negative.';
    }
    if (parsedQty <= 0) {
      return 'Quantity must be greater than zero.';
    }
    return '';
  }, [parsedBuy, parsedSell, parsedQty]);

  const result = useMemo(
    () =>
      calculateSampleCharges({
        segment,
        buyPrice: validationError ? 0 : parsedBuy,
        sellPrice: validationError ? 0 : parsedSell,
        quantity: validationError ? 0 : parsedQty,
      }),
    [segment, parsedBuy, parsedSell, parsedQty, validationError]
  );

  const brokerageShare =
    result.totalCharges > 0
      ? Math.round((result.brokerage / result.totalCharges) * 100)
      : 0;
  const taxShare = result.totalCharges > 0 ? 100 - brokerageShare : 0;

  const handleReset = () => {
    setSegment('delivery');
    setBuyPrice(DEFAULT_VALUES.buyPrice);
    setSellPrice(DEFAULT_VALUES.sellPrice);
    setQuantity(DEFAULT_VALUES.quantity);
  };

  return (
    <div className="calc">
      {/* Input Panel */}
      <div className="calc__inputs">
        <div className="calc__inputs-header">
          <div>
            <h3 className="calc__title">Trade Inputs</h3>
            <p className="calc__subtitle">
              Adjust values to preview an illustrative cost breakdown.
            </p>
          </div>
          <button type="button" className="calc__reset" onClick={handleReset}>
            Reset
          </button>
        </div>

        <fieldset className="calc__fieldset">
          <legend className="calc__label">Segment</legend>
          <div className="calc__segments">
            {SEGMENTS.map((item) => {
              const isActive = segment === item.id;
              return (
                <label
                  key={item.id}
                  className={`calc__segment-option${
                    isActive ? ' calc__segment-option--active' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="calc-segment"
                    value={item.id}
                    checked={isActive}
                    onChange={() => setSegment(item.id)}
                    className="calc__segment-input"
                  />
                  <span>{item.shortLabel}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="calc__fields">
          <div className="calc__field">
            <label htmlFor="calc-buy-price" className="calc__label">
              Buy Price
            </label>
            <div className="calc__input-wrap">
              <span className="calc__prefix" aria-hidden="true">₹</span>
              <input
                id="calc-buy-price"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={buyPrice}
                onChange={(e) => setBuyPrice(e.target.value)}
                aria-invalid={!Number.isFinite(parsedBuy) || parsedBuy < 0}
                aria-describedby={validationError ? 'calc-validation-error' : undefined}
                className="calc__input calc__input--prefixed"
              />
            </div>
          </div>

          <div className="calc__field">
            <label htmlFor="calc-sell-price" className="calc__label">
              Sell Price
            </label>
            <div className="calc__input-wrap">
              <span className="calc__prefix" aria-hidden="true">₹</span>
              <input
                id="calc-sell-price"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={sellPrice}
                onChange={(e) => setSellPrice(e.target.value)}
                aria-invalid={!Number.isFinite(parsedSell) || parsedSell < 0}
                aria-describedby={validationError ? 'calc-validation-error' : undefined}
                className="calc__input calc__input--prefixed"
              />
            </div>
          </div>

          <div className="calc__field">
            <label htmlFor="calc-quantity" className="calc__label">
              Quantity
            </label>
            <input
              id="calc-quantity"
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              aria-invalid={!Number.isFinite(parsedQty) || parsedQty <= 0}
              aria-describedby={validationError ? 'calc-validation-error' : undefined}
              className="calc__input"
            />
          </div>
        </div>

        {validationError && (
          <p id="calc-validation-error" className="calc__error" role="alert">
            {validationError}
          </p>
        )}

        <p className="calc__sample-hint">
          <strong>Active Sample Model — {result.config.label}:</strong>{' '}
          {result.config.brokerageSummary}. Statutory and exchange levies use
          separate illustrative percentages ({result.config.sttLabel};{' '}
          {result.config.stampLabel}; 0.003% exchange; 0.0001% regulatory; 18%
          sample GST on service charges).
        </p>
      </div>

      {/* Live Output Panel */}
      <div className="calc__output" aria-live="polite">
        <div className="calc__output-header">
          <h3 className="calc__output-title">Estimated Breakdown</h3>
          <span className="calc__sample-pill">SAMPLE RATES</span>
        </div>

        <div className="calc__summary-grid">
          <div className="calc__metric">
            <p className="calc__metric-label">Buy Value</p>
            <p className="calc__metric-value">{formatINR(result.buyValue)}</p>
          </div>
          <div className="calc__metric">
            <p className="calc__metric-label">Sell Value</p>
            <p className="calc__metric-value">{formatINR(result.sellValue)}</p>
          </div>
          <div className="calc__metric">
            <p className="calc__metric-label">Turnover</p>
            <p className="calc__metric-value">{formatINR(result.turnover)}</p>
          </div>
        </div>

        <div className="calc__rows">
          <div className="calc__row calc__row--primary">
            <span className="calc__row-label">
              Estimated Brokerage ({result.config.brokerageRateLabel})
            </span>
            <span className="calc__row-value">{formatINR(result.brokerage)}</span>
          </div>

          <div className="calc__row">
            <span className="calc__row-label">
              Statutory &amp; Exchange Charges (Sample)
            </span>
            <span className="calc__row-value">
              {formatINR(result.statutoryAndExchange)}
            </span>
          </div>

          <div className="calc__subrows">
            <div className="calc__subrow">
              <span>STT (sample)</span>
              <span className="calc__subrow-val">{formatINR(result.stt)}</span>
            </div>
            <div className="calc__subrow">
              <span>Exchange txn charge (sample)</span>
              <span className="calc__subrow-val">{formatINR(result.exchangeTxn)}</span>
            </div>
            <div className="calc__subrow">
              <span>Regulatory levy (sample)</span>
              <span className="calc__subrow-val">{formatINR(result.regulatory)}</span>
            </div>
            <div className="calc__subrow">
              <span>Stamp duty (sample)</span>
              <span className="calc__subrow-val">{formatINR(result.stampDuty)}</span>
            </div>
            <div className="calc__subrow">
              <span>GST on service fees (18% sample)</span>
              <span className="calc__subrow-val">{formatINR(result.gst)}</span>
            </div>
          </div>
        </div>

        <div>
          <div className="calc__split-bar" aria-hidden="true">
            <div
              className="calc__split-brokerage"
              style={{ width: `${brokerageShare}%` }}
            />
            <div
              className="calc__split-taxes"
              style={{ width: `${taxShare}%` }}
            />
          </div>
          <div className="calc__split-legend">
            <span className="calc__legend-item">
              <span className="calc__legend-dot calc__legend-dot--blue" />
              Brokerage ({brokerageShare}%)
            </span>
            <span className="calc__legend-item">
              <span className="calc__legend-dot calc__legend-dot--violet" />
              Statutory &amp; Exchange ({taxShare}%)
            </span>
          </div>
        </div>

        <div className="calc__total">
          <span className="calc__total-label">Estimated Total Charges</span>
          <span className="calc__total-value">
            {formatINR(result.totalCharges)}
          </span>
        </div>

        <p className="calc__disclaimer">
          Disclaimer: All figures are illustrative SAMPLE rates for demonstration
          only and are not official Zerodha or regulatory charges. Actual
          charges depend on current applicable rates and rules.
        </p>
      </div>
    </div>
  );
}

export default BrokerageCalculator;
