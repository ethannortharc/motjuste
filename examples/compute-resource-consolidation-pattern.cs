using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;

var builder = Host.CreateApplicationBuilder(args);
builder.Services.AddSingleton<ITideFeed, TideFeed>();

// Each of these had its own VM; now one host process runs all four.
builder.Services.AddHostedService<NightlyBackup>();
builder.Services.AddHostedService<TideImport>();
builder.Services.AddHostedService<TicketEmails>();
builder.Services.AddHostedService<PhotoResizing>();

await builder.Build().RunAsync();

class TideImport(ITideFeed feed, ILogger<TideImport> log) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stop)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromHours(6));
        do
        {
            try
            {
                await feed.ImportAsync(stop);
            }
            // Contain the failure: an unhandled one would stop the other three tasks too.
            catch (Exception e) when (e is not OperationCanceledException)
            {
                log.LogError(e, "Tide import failed, retrying at the next tick");
            }
        }
        // While this task waits, the machine is free for the others.
        while (await timer.WaitForNextTickAsync(stop));
    }
}
