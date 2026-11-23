



export function ErrorFallback({ error, resetErrorBoundary }) {
    const message =
        error instanceof Error ? error.message : String(error ?? "Unknown error");
    return (
        <div role="alert">
            <h2>Something went wrong :(</h2>
            <h4>Please make a bug report to mluukkai in Discord</h4>

        </div>
    );
}