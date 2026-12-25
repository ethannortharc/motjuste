public class DevelopCompletedEventArgs(Photo? photo, Exception? error, string file)
    : AsyncCompletedEventArgs(error, cancelled: false, userState: file)
{
    public Photo Photo { get { RaiseExceptionIfNecessary(); return photo!; } }
}

public class PhotoDeveloper
{
    public event EventHandler<DevelopCompletedEventArgs>? DevelopCompleted;

    public void DevelopAsync(string file)
    {
        // remembers the caller's thread, so the event can come back to it
        var operation = AsyncOperationManager.CreateOperation(file);
        // the slow work goes to a background thread; this method returns at once
        ThreadPool.QueueUserWorkItem(_ =>
        {
            Photo? photo = null;
            Exception? error = null;
            try { photo = RawFile.Develop(file); }
            catch (Exception ex) { error = ex; } // kept for the event, not thrown here
            var done = new DevelopCompletedEventArgs(photo, error, file);
            // success or failure, completion is raised on the UI thread
            operation.PostOperationCompleted(s => DevelopCompleted?.Invoke(this, done), null);
        });
    }
}

public class GalleryForm : Form
{
    private readonly PhotoDeveloper developer = new();

    public GalleryForm() => developer.DevelopCompleted += (_, e) =>
        Text = e.Error is null ? $"{e.UserState} ready" : $"{e.UserState} failed: {e.Error.Message}";

    private void OnDevelopClick(object? sender, EventArgs e)
    {
        foreach (var file in new[] { "gulls.raw", "pier.raw", "dunes.raw" })
            developer.DevelopAsync(file); // all three run in parallel, the form stays live
    }
}
