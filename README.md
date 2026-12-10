# Runnerty modules

A curated list of official [Runnerty](https://runnerty.io) modules.

The list is [`modules.json`](modules.json) (format: [`modules.schema.json`](modules.schema.json)): for each module,
what it does, where it lives and which Runnerty versions it supports. Tools read it (Runnerty Studio offers these
modules to add them to a project), and this README is generated from it: `node scripts/readme.mjs`.

To add or change a module, edit `modules.json`, run `node scripts/readme.mjs` and submit a pull request.

Columns *Runnerty N* give the versions of the module for that Runnerty major; — means it has none yet.

## Triggers

| Module | What it does | Runnerty 4 | Runnerty 3 |
| :-- | :-- | :-- | :-- |
| [File watcher](https://github.com/runnerty/trigger-file-watcher) | Starts chains when files are added, changed or deleted in a path. | — | `^3.0.0` |
| [Immediate](https://github.com/runnerty/trigger-immediate) | Starts its chains right away when Runnerty starts; meant for internal testing. | `^4.0.0-alpha.0` (alpha) | `^3.0.0` |
| [Schedule](https://github.com/runnerty/trigger-schedule) | Starts chains on a schedule: a cron expression with a time zone, or a date. | `^4.0.0-alpha.0` (alpha) | `^3.0.0` |
| [Server](https://github.com/runnerty/trigger-server) | Starts chains when an HTTP request arrives at an endpoint of a server declared in the config. | `^4.0.0-alpha.0` (alpha) | `^3.0.0` |
| [Twitter](https://github.com/runnerty/trigger-twitter) | Starts chains for tweets of a hashtag, streamed from Twitter. | — | `^1.0.0` |

## Executors

| Module | What it does | Runnerty 4 | Runnerty 3 |
| :-- | :-- | :-- | :-- |
| [Amazon EC2](https://github.com/runnerty/executor-ec2) | Calls methods of the Amazon EC2 API, such as creating a snapshot. | — | `^0.0.1` |
| [Amazon S3](https://github.com/runnerty/executor-s3) | Uploads, downloads, lists and deletes objects in Amazon S3 buckets. | `^4.0.0-alpha.0` (alpha) | `^3.0.0` |
| [AMQP](https://github.com/runnerty/executor-amqp) | Publishes messages to an AMQP 0-9-1 broker such as RabbitMQ. | — | `^3.0.0` |
| [Check online service](https://github.com/runnerty/executor-check-online-service) | Checks that a web service is online and, optionally, that its page contains a text. | — | `^3.0.0` |
| [CSV to JSON](https://github.com/runnerty/executor-csv2json) | Turns a CSV file into JSON. | — | `^3.0.0` |
| [Cypress](https://github.com/runnerty/executor-cypress) | Runs Cypress tests. | — | `^3.0.0` |
| [Decompress](https://github.com/runnerty/executor-decompress) | Extracts zip, tar, gzip, 7z and rar archives with the system's command-line tools. | — | `^3.0.0` |
| [Filesystem](https://github.com/runnerty/executor-filesystem) | Runs file system operations such as stat, ls and mkdir. | — | `^1.0.0` |
| [HTTP](https://github.com/runnerty/executor-http) | Makes HTTP requests with headers, auth, files sent as a form and pagination, and can save the response to a file. | `^4.0.0-alpha.0` (alpha) | `^3.0.0` |
| [Iconv](https://github.com/runnerty/executor-iconv) | Converts the character encoding of a file (for example from ISO-8859-1 to UTF-8). | — | `^1.0.0` |
| [Image](https://github.com/runnerty/executor-image) | Processes, converts and optimizes images (JPG, PNG, WEBP, SVG and more) with sharp and imagemin. | — | `^3.0.0` |
| [Iterable](https://github.com/runnerty/executor-iterable) | Gives a list, from the plan or a JSON file, as the data of its process for a chain to iterate. | `^4.0.0-alpha.0` (alpha) | `^3.0.0` |
| [JavaScript](https://github.com/runnerty/executor-js) | Runs a function of a JavaScript script in a child process of Node.js. | `^4.0.0-alpha.0` (alpha) | `^3.0.0` |
| [JSON to CSV](https://github.com/runnerty/executor-json2csv) | Turns JSON data into a CSV file. | `^4.0.0-alpha.0` (alpha) | `^3.0.0` |
| [Mail](https://github.com/runnerty/executor-mail) | Sends emails with EJS templates and attachments. | `^4.0.0-alpha.0` (alpha) | `^3.0.0` |
| [Microsoft SQL Server](https://github.com/runnerty/executor-sqlserver) | Runs queries and SQL files against Microsoft SQL Server, optionally through an SSH tunnel. | `^5.0.0-alpha.0` (alpha) | `^4.0.0` |
| [MQTT](https://github.com/runnerty/executor-mqtt) | Publishes messages to an MQTT broker. | — | `^3.0.0` |
| [MySQL](https://github.com/runnerty/executor-mysql) | Runs queries and SQL files against MySQL, with parameters, and exports results to CSV, XLSX or JSON. | `^4.0.0-alpha.0` (alpha) | `^3.0.0` |
| [PDF](https://github.com/runnerty/executor-pdf) | Generates PDF files from HTML with EJS templates. | — | `^1.0.0` |
| [PostgreSQL](https://github.com/runnerty/executor-postgres) | Runs queries and SQL files against PostgreSQL and exports results to CSV, XLSX or JSON. | — | `^3.0.0` |
| [Puppeteer export](https://github.com/runnerty/executor-puppeteer-export) | Exports HTML to PDF or images with Puppeteer and EJS templates. | — | `^3.0.0` |
| [Redis](https://github.com/runnerty/executor-redis) | Runs commands against a Redis server. | — | `^3.0.0` |
| [SCP](https://github.com/runnerty/executor-scp) | Copies files to and from remote machines with scp. | — | `^3.0.0` |
| [SFTP](https://github.com/runnerty/executor-ftp) | Transfers and manages files over SFTP (SSH); plain FTP and FTPS are not supported. | `^4.0.0-alpha.0` (alpha) | `^3.0.0` |
| [Shell](https://github.com/runnerty/executor-shell) | Runs shell commands on this machine or on a remote one over SSH. | `^4.0.0-alpha.0` (alpha) | `^3.0.0` |
| [Snowflake](https://github.com/runnerty/executor-snowflake) | Runs queries and SQL files against Snowflake. | — | `^1.0.0` |
| [Twitter](https://github.com/runnerty/executor-twitter) | Calls methods of the Twitter API, such as retweeting. | — | `^2.0.0` |
| [Wait](https://github.com/runnerty/executor-wait) | Waits a given time: a process that only makes the chain wait. | `^4.0.0-alpha.0` (alpha) | `^3.0.0` |
| [XML/JSON parser](https://github.com/runnerty/executor-parse-xml-json) | Converts XML to JSON and JSON to XML. | — | `^3.0.0` |

## Notifiers

| Module | What it does | Runnerty 4 | Runnerty 3 |
| :-- | :-- | :-- | :-- |
| [Console](https://github.com/runnerty/notifier-console) | Writes notifications to the console, the log of Runnerty. | `^4.0.0-alpha.0` (alpha) | `^3.0.0` |
| [Mail](https://github.com/runnerty/notifier-mail) | Sends notifications by email, with templates. | `^4.0.0-alpha.0` (alpha) | `^3.0.0` |
| [Slack](https://github.com/runnerty/notifier-slack) | Sends notifications to Slack channels. | — | `^3.0.0` |
| [Telegram](https://github.com/runnerty/notifier-telegram) | Sends notifications to Telegram chats through a bot. | — | `^3.0.0` |
| [Twilio SMS](https://github.com/runnerty/notifier-twilio) | Sends notifications as SMS with Twilio. | — | `^3.0.0` |
