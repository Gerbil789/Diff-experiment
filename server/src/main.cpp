#include <drogon/drogon.h>
#include <fstream>
#include <filesystem>
#include <chrono>
#include <string_view>

namespace
{
bool isValidCsvPayload(std::string_view body)
{
  if (body.empty())
  {
    return false;
  }

  // Require at least a header line and one data row
  const auto firstNewline = body.find('\n');
  if (firstNewline == std::string_view::npos)
  {
    return false;
  }

  const std::string_view rest = body.substr(firstNewline + 1);
  for (char ch : rest)
  {
    if (ch != '\r' && ch != '\n' && ch != ' ' && ch != '\t')
    {
      return true;
    }
  }
  return false;
}
} // namespace

int main()
{
  std::filesystem::create_directories("results");
  std::filesystem::create_directory("logs");

  drogon::app()
    .setDocumentRoot("./client")
    .setHomePage("index.html")
    .setLogPath("./logs")
    .setLogLevel(trantor::Logger::kInfo);

  // POST /api/results (expects text/csv)
  drogon::app().registerHandler(
    "/api/results",
    [](const drogon::HttpRequestPtr& req, std::function<void(const drogon::HttpResponsePtr&)>&& callback)
    {
      const std::string_view body = req->body();
      if (!isValidCsvPayload(body))
      {
        auto resp = drogon::HttpResponse::newHttpResponse();
        resp->setStatusCode(drogon::HttpStatusCode::k400BadRequest);
        resp->setContentTypeCode(drogon::CT_TEXT_PLAIN);
        resp->setBody("Invalid or empty CSV payload");
        callback(resp);
        return;
      }

      const auto now = std::chrono::duration_cast<std::chrono::microseconds>(
        std::chrono::system_clock::now().time_since_epoch()
      ).count();

      const std::string filename = "results/result_" + std::to_string(now) + ".csv";

      std::ofstream outfile(filename, std::ios::binary);
      if (!outfile.is_open())
      {
        LOG_ERROR << "Failed to open output file: " << filename;
        auto resp = drogon::HttpResponse::newHttpResponse();
        resp->setStatusCode(drogon::HttpStatusCode::k500InternalServerError);
        resp->setContentTypeCode(drogon::CT_TEXT_PLAIN);
        resp->setBody("Failed to save CSV file");
        callback(resp);
        return;
      }

      outfile.write(body.data(), static_cast<std::streamsize>(body.size()));
      outfile.close();
      LOG_INFO << "Saved CSV submission to: " << filename;

      auto resp = drogon::HttpResponse::newHttpResponse();
      resp->setStatusCode(drogon::HttpStatusCode::k200OK);
      resp->setContentTypeCode(drogon::CT_TEXT_PLAIN);
      resp->setBody("saved");
      callback(resp);
    },
    { drogon::Post }
  );

  LOG_INFO << "Server listening on http://0.0.0.0:8080";
  drogon::app().addListener("0.0.0.0", 8080).run();
}