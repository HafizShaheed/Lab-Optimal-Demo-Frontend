import React, { useState } from "react";
import ImmunityAccordion from "./BodySystemAccordions/ImmunityAccordion";
import DigestiveAccordion from "./BodySystemAccordions/DigestiveAccordion";
import NerveAccordion from "./BodySystemAccordions/NerveAccordion";
import RespiratoryAccordion from "./BodySystemAccordions/RespiratoryAccordion";
import BloodAccordion from "./BodySystemAccordions/BloodAccordion";
import HormonesAccordion from "./BodySystemAccordions/HormonesAccordion";
import LiverAccordion from "./BodySystemAccordions/LiverAccordion";
import CardiovascularAccordion from "./BodySystemAccordions/CardiovascularAccordion";
import UrogenitalAccordion from "./BodySystemAccordions/UrogenitalAccordion";
import CircularProgressBar from "./CircularProgressBar/CircularProgressBar";

function BodySystemQuestionnaires({ completedPerecntages }) {
  return (
    <>
      <div class="accordion-item">
        <h2 class="accordion-header" id="panelsStayOpen-headingfour">
          <button
            class="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#panelsStayOpen-collapsefour"
            aria-expanded="false"
            aria-controls="panelsStayOpen-collapsefour"
          >
            Body System Questionnaires
            <CircularProgressBar value={completedPerecntages?.BodySystem?.CompletedPercentage} completedValue={20} />
          </button>
        </h2>
        <div
          id="panelsStayOpen-collapsefour"
          class="accordion-collapse collapse"
          aria-labelledby="panelsStayOpen-headingfour"
        >
          <div class="accordion-body">
            <div className="content-accordion-body-customer-health">
              {/* Immunity accordion   */}
              <ImmunityAccordion
                completedPerecntages={
                  completedPerecntages?.immunity?.CompletedPercentage
                }
              />

              {/* Digestive accordion   */}
              <DigestiveAccordion
                completedPerecntages={
                  completedPerecntages?.digestive?.CompletedPercentage
                }
              />

              {/* Nerves accordion   */}
              <NerveAccordion
                completedPerecntages={
                  completedPerecntages?.nerves?.CompletedPercentage
                }
              />

              {/* Respiratory accordion   */}
              <RespiratoryAccordion
                completedPerecntages={
                  completedPerecntages?.Respiratory?.CompletedPercentage
                }
              />

              {/* Blood accordion   */}
              <BloodAccordion
                completedPerecntages={
                  completedPerecntages?.Blood?.CompletedPercentage
                }
              />

              {/* Hormones accordion   */}
              <HormonesAccordion
                completedPerecntages={
                  completedPerecntages?.Hormones?.CompletedPercentage
                }
              />

              {/* Liver accordion   */}
              <LiverAccordion
                completedPerecntages={
                  completedPerecntages?.Liver?.CompletedPercentage
                }
              />

              {/* Cardiovascular accordion   */}
              <CardiovascularAccordion
                completedPerecntages={
                  completedPerecntages?.Cardiovascular?.CompletedPercentage
                }
              />

              {/* Urogenital accordion   */}
              <UrogenitalAccordion
                completedPerecntages={
                  completedPerecntages?.Urogenital?.CompletedPercentage
                }
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BodySystemQuestionnaires;
