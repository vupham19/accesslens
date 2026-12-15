type Props = {
    message: string;
  };

  export function ReportError({
    message,
  }: Props) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-8">
        <h2 className="text-lg font-semibold text-red-700">
          Unable to Load Report
        </h2>

        <p className="mt-2 text-red-600">
          {message}
        </p>
      </div>
    );
  }