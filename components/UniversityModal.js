import React from "react";
import ModalShell from "./ModalShell";

// UG universities link straight to a PDF brochure; show it in the app
// instead of bouncing the user to a new tab.
const UniversityModal = ({ show, onHide, content }) => {
  if (!content) return null;

  const title = content.name.replace(/\n/g, " ");
  const pdfPath = content.link;

  return (
    <ModalShell
      show={show}
      onHide={onHide}
      eyebrow="University"
      title={title}
      wide
      bodyClassName="state-modal-body"
      footer={
        pdfPath ? (
          <a className="btn btn-ghost btn-sm" href={pdfPath} target="_blank" rel="noreferrer">
            Open the PDF in a new tab ↗
          </a>
        ) : null
      }
    >
      {pdfPath ? (
        <iframe
          src={`${pdfPath}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`}
          title={`${title} brochure`}
          className="embedded-pdf"
        />
      ) : (
        <div className="no-content-message">
          <p>No brochure available for {title}.</p>
        </div>
      )}
    </ModalShell>
  );
};

export default UniversityModal;
