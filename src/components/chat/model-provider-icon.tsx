import React from "react";
import { Eye } from "lucide-react";
import ZaeLogo from "@/components/ui/zae-logo";

/** Logo of the model that answers: the Zae Labs logo, or an eye for the one that sees pictures. */
export function ModelProviderIcon({
  provider = "zae",
  size = 24,
}: {
  provider?: string;
  /** Height of the logo in px. */
  size?: number;
}) {
  if (provider === "zai") {
    return (
      <Eye size={Math.round(size * 0.9)} strokeWidth={2} className="text-song" aria-hidden="true" />
    );
  }
  return (
    <span aria-hidden="true" className="inline-flex">
      <ZaeLogo height={size} ink="currentColor" />
    </span>
  );
}
