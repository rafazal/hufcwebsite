import { useEffect } from "react";

const SCRIPT_ID = "charitystack-embed";
const SCRIPT_SRC =
  "https://prod-donation-elements-b-donationelementsjsfilesb-1m4f4dl6p6b21.s3.us-east-2.amazonaws.com/bundle.js";
const ORG_ID = "org_l2aN4q4Ki6";
export const CHARITYSTACK_FORM_ID = "5e357889-b134-48a6-8c04-b21efc90bc24";

function CharityStackForm() {
  useEffect(() => {
    const existing = document.getElementById(SCRIPT_ID);
    if (existing) {
      existing.remove();
    }

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.id = SCRIPT_ID;
    script.dataset.id = ORG_ID;
    script.src = SCRIPT_SRC;
    document.head.appendChild(script);
  }, []);

  return (
    <div
      data-entity="EMBED_FORM"
      data-source="CharityStack"
      id={CHARITYSTACK_FORM_ID}
    />
  );
}

export default CharityStackForm;
