type Props = React.ComponentProps<"div"> & {
  text: React.ReactNode;
  acceptLabel?: string;
  rejectLabel?: string;
  onAccept?: () => void;
  onReject?: () => void;
  position?: "left" | "center" | "right";
  fullWidth?: boolean;
};

export function BannerPrivacyNotice({
  text,
  acceptLabel = "Accept all",
  rejectLabel = "Reject all",
  onAccept,
  onReject,
  position = "right",
  fullWidth = false,
  className = "",
  ...props
}: Props) {
  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-0 px-6 py-6 ${fullWidth && "border-t-1"} ${className}`}
      {...props}
    >
      <div
        className={`pointer-events-auto flex flex-col gap-y-4 ${fullWidth && "md:flex-row justify-between gap-x-8"} ${position === "right" && "ml-auto"} ${position === "center" && "mx-auto"} ${position === "left" && "mr-auto"} ${!fullWidth && "max-w-144"} ${!fullWidth && "rounded-xl p-6 shadow-lg ring-1"} bg-background`}
      >
        <p className="text-sm text-gray-900">{text}</p>
        <div className="flex shrink-0 items-center gap-x-5">
          <button
            type="button"
            onClick={onAccept}
            className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:text-gray-900"
          >
            {acceptLabel}
          </button>
          <button
            type="button"
            onClick={onReject}
            className="text-sm font-semibold text-muted-foreground"
          >
            {rejectLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
