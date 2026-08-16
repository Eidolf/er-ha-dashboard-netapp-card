import { NetAppOntapCard } from "./card/netapp-ontap-card";
import { NetAppOntapCardEditor } from "./editor/netapp-ontap-card-editor";
import { CARD_VERSION, CARD_NAME } from "./constants";

// Register custom elements
if (!customElements.get("netapp-ontap-card")) {
  customElements.define("netapp-ontap-card", NetAppOntapCard);
}

if (!customElements.get("netapp-ontap-card-editor")) {
  customElements.define("netapp-ontap-card-editor", NetAppOntapCardEditor);
}

// Register with Home Assistant custom cards list
const windowWithCards = window as unknown as Window & {
  customCards?: Array<{ type: string; name: string; description: string; preview: boolean }>;
};

windowWithCards.customCards = windowWithCards.customCards || [];
windowWithCards.customCards.push({
  type: "netapp-ontap-card",
  name: "NetApp ONTAP Card",
  description: "Enterprise storage monitoring card for NetApp ONTAP appliances with 2D SVG & 3D WebGL Digital Twin visualization.",
  preview: true,
});

console.info(
  `%c ${CARD_NAME.toUpperCase()} %c v${CARD_VERSION} `,
  "color: white; background: #0284c7; font-weight: 700; border-radius: 3px 0 0 3px;",
  "color: #0284c7; background: #0f172a; font-weight: 700; border-radius: 0 3px 3px 0;"
);

export { NetAppOntapCard, NetAppOntapCardEditor };
