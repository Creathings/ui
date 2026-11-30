import { Toaster as Sonner, toast, type ToasterProps } from "sonner";

export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      toastOptions={{ classNames: {
        toast: "!rounded-md !border !border-border !bg-popover !text-popover-foreground !shadow-none !text-sm",
        description: "!text-muted-foreground",
      } }}
      {...props}
    />
  );
}
export { toast };
