import type { DocumentActionComponent, DocumentActionDescription } from "sanity";
import { EyeOpenIcon } from "@sanity/icons/EyeOpen";
import { openStudioPreview } from "../lib/preview";

export const PreviewAction: DocumentActionComponent = (
  props
): DocumentActionDescription => {
  const { type, draft, published } = props;

  return {
    label: "Preview",
    icon: EyeOpenIcon,
    title: "Open draft live preview in new tab",
    group: ["default", "paneActions"],
    onHandle: () => {
      const draftSlug = (draft?.slug as { current?: string } | undefined)?.current;
      const pubSlug = (published?.slug as { current?: string } | undefined)?.current;
      openStudioPreview(type, draftSlug || pubSlug);
    },
  };
};
