"use client";

import { useEffect, useRef, useState } from "react";

export type Plan = {
  name: string;
  price: string;
  amount: number;
  qrImage: string;
  description: string;
  features: string[];
  featured?: boolean;
};

const recipientName = "INPACTO SOCIAL MEDIA";
const recipientCity = "ARARAQUARA-SP";

export default function PlanCheckout({ plans }: { plans: Plan[] }) {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [activeDialog, setActiveDialog] = useState<"details" | "payment" | null>(null);
  const detailsDialog = useRef<HTMLDialogElement>(null);
  const paymentDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (activeDialog === "details") {
      paymentDialog.current?.close();
      if (!detailsDialog.current?.open) {
        detailsDialog.current?.showModal();
      }
    } else if (activeDialog === "payment") {
      detailsDialog.current?.close();
      if (!paymentDialog.current?.open) {
        paymentDialog.current?.showModal();
      }
    } else {
      detailsDialog.current?.close();
      paymentDialog.current?.close();
    }
  }, [activeDialog]);

  function closeCheckout() {
    setActiveDialog(null);
    setSelectedPlan(null);
  }

  return (
    <>
      <div className="plans-grid">
        {plans.map((plan) => (
          <article
            className={`plan-card${plan.featured ? " plan-card-featured" : ""}`}
            key={plan.name}
          >
            {plan.featured && <span className="plan-badge">Mais escolhido</span>}
            <h3>{plan.name}</h3>
            <p className="plan-description">{plan.description}</p>
            <p className="plan-price">{plan.price}</p>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>
              ))}
            </ul>
            <button
              className={`button ${plan.featured ? "button-red" : "button-dark"}`}
              type="button"
              onClick={() => {
                setSelectedPlan(plan);
                setActiveDialog("details");
              }}
            >
              Quero este plano <span aria-hidden="true">→</span>
            </button>
          </article>
        ))}
      </div>

      <dialog
        className="checkout-dialog"
        ref={detailsDialog}
        aria-labelledby="plan-details-title"
        onClose={() => {
          if (activeDialog === "details") {
            setActiveDialog(null);
          }
        }}
      >
        {selectedPlan && (
          <div className="checkout-content">
            <button
              className="dialog-close"
              type="button"
              aria-label="Fechar detalhes do plano"
              onClick={closeCheckout}
            >
              ×
            </button>
            <span className="dialog-eyebrow">Plano selecionado</span>
            <h2 id="plan-details-title">Plano {selectedPlan.name}</h2>
            <p className="dialog-description">{selectedPlan.description}</p>
            <div className="checkout-value">
              <span>Valor do plano</span>
              <strong>{selectedPlan.price}</strong>
            </div>
            <ul className="checkout-features">
              {selectedPlan.features.map((feature) => (
                <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>
              ))}
            </ul>
            <button
              className="button button-dark checkout-action"
              type="button"
              onClick={() => setActiveDialog("payment")}
            >
              Ir para o pagamento <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </dialog>

      <dialog
        className="checkout-dialog payment-dialog"
        ref={paymentDialog}
        aria-labelledby="pix-payment-title"
        onClose={() => {
          if (activeDialog === "payment") {
            setActiveDialog(null);
          }
        }}
      >
        {selectedPlan && (
          <div className="checkout-content payment-content">
            <button
              className="dialog-close"
              type="button"
              aria-label="Fechar pagamento"
              onClick={closeCheckout}
            >
              ×
            </button>
            <span className="dialog-eyebrow">Pagamento via Pix</span>
            <h2 id="pix-payment-title">Finalize seu plano</h2>
            <p className="dialog-description">
              Escaneie o QR Code no aplicativo do seu banco e confira o recebedor e o valor antes de confirmar.
            </p>
            <div className="pix-qr-frame" aria-live="polite">
              <img
                src={selectedPlan.qrImage}
                alt={`QR Code Pix para pagar ${selectedPlan.price} pelo plano ${selectedPlan.name}`}
              />
            </div>
            <div className="pix-payment-details">
              <span>Plano <strong>{selectedPlan.name}</strong></span>
              <span>Recebedor <strong>{recipientName}</strong></span>
              <span>Cidade <strong>{recipientCity}</strong></span>
              <span>Valor <strong>{selectedPlan.price}</strong></span>
            </div>
            <button
              className="button button-outline checkout-back"
              type="button"
              onClick={() => setActiveDialog("details")}
            >
              Voltar aos detalhes
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
