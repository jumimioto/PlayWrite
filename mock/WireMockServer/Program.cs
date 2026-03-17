using WireMock.RequestBuilders;
using WireMock.ResponseBuilders;
using WireMock.Server;
using WireMock.Settings;

var port = 9091;
for (var i = 0; i < args.Length; i++)
{
  if (args[i] is "--port" or "-p")
  {
    if (i + 1 < args.Length && int.TryParse(args[i + 1], out var parsed))
      port = parsed;
  }
}

var server = WireMockServer.Start(new WireMockServerSettings
{
  Port = port,
  StartAdminInterface = true,
  ReadStaticMappings = false
});

server
  .Given(
    Request.Create()
      .WithPath("/api/health")
      .UsingGet()
  )
  .RespondWith(
    Response.Create()
      .WithStatusCode(200)
      .WithHeader("Content-Type", "application/json")
      .WithBody("""
      {"status":"ok"}
      """)
  );

server
  .Given(
    Request.Create()
      .WithPath("/api/users/1")
      .UsingGet()
  )
  .RespondWith(
    Response.Create()
      .WithStatusCode(200)
      .WithHeader("Content-Type", "application/json")
      .WithBody("""
      {"id":1,"name":"Test User"}
      """)
  );

Console.WriteLine($"WireMock.NET running on http://127.0.0.1:{port}");
Console.WriteLine("Press Ctrl+C to stop.");

var tcs = new TaskCompletionSource();
Console.CancelKeyPress += (_, e) =>
{
  e.Cancel = true;
  tcs.TrySetResult();
};

await tcs.Task;
server.Stop();

