"use client";

import Button from "@/components/ui/Button";

type Props = {
  open: boolean;
  loading: boolean;
  title?: string;
  description?: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function DeleteConfirmModal({
  open,
  loading,
  title = "Delete Stock?",
  description = "Are you sure you want to delete this stock? This action cannot be undone.",
  onCancel,
  onConfirm,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-sm">
        <h2 className="text-lg font-semibold mb-3 text-black">
          {title}
        </h2>

        <p className="text-sm text-gray-600 mb-6">
          {description}
        </p>

        <div className="flex justify-end gap-3">
          {/* Cancel */}
          <Button
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </Button>

          {/* Delete */}
          <Button
            variant="primary"
            loading={loading}
            onClick={onConfirm}
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}
