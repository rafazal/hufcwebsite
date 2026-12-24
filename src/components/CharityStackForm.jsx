import { useEffect, useRef } from "react";
import { cleanupCharityStackOverlay } from "../lib/charityStack";

const SCRIPT_ID = "charitystack-embed";
const SCRIPT_SRC =
  "https://prod-donation-elements-b-donationelementsjsfilesb-1m4f4dl6p6b21.s3.us-east-2.amazonaws.com/bundle.js";
const ORG_ID = "org_l2aN4q4Ki6";
export const CHARITYSTACK_FORM_ID = "5e357889-b134-48a6-8c04-b21efc90bc24";

function CharityStackForm() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const embed = document.createElement("div");
    embed.dataset.entity = "EMBED_FORM";
    embed.dataset.source = "CharityStack";
    embed.id = CHARITYSTACK_FORM_ID;
    container.replaceChildren(embed);

    if (!document.getElementById(SCRIPT_ID)) {
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.id = SCRIPT_ID;
      script.dataset.id = ORG_ID;
      script.src = SCRIPT_SRC;
      document.head.appendChild(script);
    }

    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      if (!params.has("elementid")) {
        cleanupCharityStackOverlay();
      }
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      container.replaceChildren();
      cleanupCharityStackOverlay();
    };
  }, []);

  return <div ref={containerRef} />;
}

export default CharityStackForm;
