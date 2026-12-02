---
title: Awesome PostgreSQL
tags:
  - database
  - postgresql
  - helpful
  - usage
  - cheatsheet
description: "Curated links and notes on PostgreSQL: high availability with Patroni, backup with pg_dump, tuning, monitoring, security, migration and psql cheat sheets."
---

![[thumbnail-postgresql.png|center|600]]
# Documentation and Articles

## Awesome Repositories

- [awesome-postgres](https://github.com/dhamaniasad/awesome-postgres): A curated list of awesome PostgreSQL software, libraries, tools and resources
- [PostgreSQL Wiki](https://wiki.postgresql.org/wiki/Main_Page): Contains user documentation, how-tos, and tips 'n' tricks related to PostgreSQL
## Cheatsheet

- [Github Gist - psql-with-gzip-cheatsheet.sh](https://gist.github.com/brock/7a7a70300096632cec30)
## HA & Scaling

- [Percona - High Availability in PostgreSQL with Patroni](https://docs.percona.com/postgresql/17/solutions/high-availability.html) 🌟 **(Recommended)**
- [Palark - Migrating a PostgreSQL database cluster managed by Patroni](https://blog.palark.com/migrating-a-postgresql-cluster-managed-by-patroni/) 🌟 **(Recommended)**
- [From Standalone to High Availability: Convert Your PostgreSQL Database to a Patroni Cluster](https://www.mydbops.com/blog/from-standalone-to-high-availability-convert-your-postgresql-database-to-a-patroni-cluster)
## Setup

- [Linode - A Comparison of High Availability PostgreSQL Solutions](https://www.linode.com/docs/guides/comparison-of-high-availability-postgresql-solutions/)
- [Youtube - Techno Tim - PostgreSQL Clustering the Hard Way... High Availability, Scalable, Production Ready Postgres](https://www.youtube.com/watch?v=RHwglGf_z40&t=1529s&ab_channel=TechnoTim) 🌟 **(Recommended)**
- [DevOps.vn - Triển khai PostgreSQL high availability với Patroni trên Ubuntu (Cực kỳ chi tiết)](https://devops.vn/posts/cai-dat-postgresql-high-availability-tren-ubuntu/) 🌟 **(Recommended)**
- [Portworx - Kubernetes Operator for PostgreSQL: How to Choose and Set Up One](https://portworx.com/blog/choosing-a-kubernetes-operator-for-postgresql/)
## Tips & Configuration

- [Medium - Postgres is eating the database world](https://medium.com/@fengruohang/postgres-is-eating-the-database-world-157c204dcfc4) 🌟 **(Recommended)**
- [How To Kill All Connections to a Database in PostgreSQL](https://www.dbvis.com/thetable/how-to-kill-all-connections-to-a-database-in-postgresql/)
- [Medium - Solve PostgreSQL DataFileRead and buffer_io with Parameter Tuning](https://medium.com/@Monika_Yadav/solve-postgresql-datafileread-and-buffer-io-with-parameter-tuning-72c8a3d0c5be)
- [Azure PostgreSQL - Backup and Restore](https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/concepts-backup-restore)
- [Internet - Useful PostgreSQL (psql) queries, commands and snippets](https://codefibershq.com/blog/useful-postgresql-pgsql-queries-commands-and-snippets) 🌟 **(Recommended)**
- [Github Gist - PSQL Cheatsheet](https://gist.github.com/Kartones/dd3ff5ec5ea238d4c546)
- [Medium - Running SpiceDB with Postgresql using docker-compose](https://akoserwal.medium.com/running-spicedb-with-postgresql-using-docker-compose-cc7ee999da73)
- [Citus - Citus 12: Schema-based sharding for PostgreSQL](https://www.citusdata.com/blog/2023/07/18/citus-12-schema-based-sharding-for-postgres/) 🌟 **(Recommended)**
## Optimization

- [PostgreSQL - Chapter 14. Performance Tips](https://www.postgresql.org/docs/current/performance-tips.html) 🌟 **(Recommended)**
- [Viblo - Performance optimization với PostgreSQL (Vietnamese)](https://viblo.asia/s/performance-optimization-voi-postgresql-OVlYq8oal8W)
- [Percona - PostgreSQL Performance Tuning Guide: Settings That Make a Difference](https://www.percona.com/blog/tuning-postgresql-database-parameters-to-optimize-performance/) 🌟 **(Recommended)**
## Monitoring and Observability

- [PostgreSQL - Chapter 27. Monitoring Database Activity](https://www.postgresql.org/docs/current/monitoring.html) 🌟 **(Recommended)**
- [Percona - Effective PostgreSQL Monitoring: Key Metrics and Tools](https://www.percona.com/blog/key-metrics-and-tools-for-effective-postgresql-monitoring/) 🌟 **(Recommended)**
- [Cybertec - Tracking changes in PostgreSQL](https://www.cybertec-postgresql.com/en/tracking-changes-in-postgresql/)
## Security

- [Percona - PostgreSQL Security: A Comprehensive Guide to Hardening Your Database](https://www.percona.com/blog/postgresql-database-security-what-you-need-to-know/)
- [Medium - Everyting About Postgres Security](https://ozwizard.medium.com/everyting-about-postgres-security-026a8b617bf8) 🌟 **(Recommended)**

# PostgreSQL Tools

![[meme-technology.png|center]]

## Backup

- [pgBackRest](https://pgbackrest.org/): a reliable backup and restore solution for PostgreSQL that seamlessly scales up to the largest databases and workloads.
- [databasus](https://github.com/databasus/databasus): PostgreSQL backup tool with Point-In-Time-Recovery and restore verification
- [onedump](https://github.com/liweiyi88/onedump): a database administration tool that streamlines backup and restore tasks across multiple databases and storage destinations.
## Driver & Connector & Extension

- [pgbouncer](https://github.com/pgbouncer/pgbouncer): lightweight connection pooler for PostgreSQL
- [citus](https://github.com/citusdata/citus): Distributed PostgreSQL as an extension
## High Availability

- [Patroni](https://github.com/patroni/patroni): A template for PostgreSQL High Availability with Etcd, Consul, ZooKeeper, or Kubernetes 🌟 **(Recommended)**
- [Pgpool](https://github.com/pgpool/pgpool2): A middleware that works between PostgreSQL servers and a PostgreSQL database client
- [cloudnative-pg](https://github.com/cloudnative-pg/cloudnative-pg): a comprehensive platform designed to seamlessly manage PostgreSQL databases within Kubernetes environments
## Hosting

- [pigsty](https://github.com/Vonng/pigsty): Battery-Included PostgreSQL Distro as a Free & Better RDS Alternative
- [autobase](https://github.com/vitabaks/autobase): PostgreSQL High-Availability Cluster (based on Patroni). Automating with Ansible
## Migration

- [pgcopydb](https://github.com/dimitri/pgcopydb): a tool that automates running `pg_dump | pg_restore` between two running Postgres servers
## Configuration Tuning

- [pgtune](https://github.com/le0pard/pgtune): Tuning PostgreSQL config by your hardware
- [postgresqltuner](https://github.com/jfcoz/postgresqltuner): Simple script to analyse your PostgreSQL database configuration, and give tuning advice
## Security

- [pgdsat](https://github.com/HexaCluster/pgdsat): PostgreSQL Database Security Assessment Tool
# PostgreSQL Installation

By default, you only download and setup the PostgreSQL following your OS repository, but somehow you need the lower or higher version of current version, you need add the key to let your apt find what version you want to download

You should reach to [Download Page of PostgreSQL (Linux Only)](https://www.postgresql.org/download/linux/) for choose version you want base on your distro, e.g: `Ubuntu`, `Debian` or `SUSE`

For easy case, you only install latest version compatible for your distro by command

```bash
sudo apt update && sudo apt install postgresql -y
```

But like I told, you want to more specific and double-check the higher or lower version, you should handle it manual, explore the repositories for helping you figure out what version should choose at [PostgreSQL - Repositories apt of Ubuntu](https://ftp.postgresql.org/pub/repos/apt/)

Now follow the manual step by PostgreSQL recommended, NOTE: Requirement `sudo`

```bash
# Import the repository signing key
sudo apt install curl ca-certificates -y
sudo install -d /usr/share/postgresql-common/pgdg
sudo curl -o /usr/share/postgresql-common/pgdg/apt.postgresql.org.asc --fail https://ftp.postgresql.org/pub/repos/apt/ACCC4CF8.asc

# Create the repository configuration file
# NOTE: Recommend use Ubuntu 22.04 or higher, if with 20.04 or lower, it will caution you for not found any package compatible
. /etc/os-release
sudo sh -c "echo 'deb [signed-by=/usr/share/postgresql-common/pgdg/apt.postgresql.org.asc] https://apt.postgresql.org/pub/repos/apt $VERSION_CODENAME-pgdg main' > /etc/apt/sources.list.d/pgdg.list"

# Update the package list
sudo apt update

# Search and find what version you want to installation
# e.g: POSTGRESQL_VERSION=17
export POSTGRESQL_VERSION=17 && sudo apt search postgresql-$POSTGRESQL_VERSION

# Install the postgresql you want, but for full version downloaded you should download via `postgres-$VERSION`, e.g: postgresql-17
export POSTGRESQL_VERSION=17 && sudo apt install postgresql-$POSTGRESQL_VERSION -y
```
# PostgreSQL Tools Usage

## Backup database

>[!info]
>PostgreSQL offer for us to using multiple way backup database inside, manipulate the output backup, moreover
>
>**Core Backup Method**
>- **Logical Backups (`pg_dump` / `pg_dumpall`):** Exports database objects or clusters as SQL statements or custom compressed archives. Best for small-to-medium databases, selective table restores, and version upgrades.
>- **Physical Backups (`pg_basebackup`):** Copies binary cluster files directly. Best for large production databases and fast disaster recovery.
>-  Archives WAL files continuously using archive_command. Enables Point-In-Time Recovery to restore the database to any exact second before a failure.
>  
>**Essential Best Practices**
>- **Follow the 3-2-1 Rule:** Keep **3 copies** of your data on **2 different media types** with **1 copy stored offsite** (such as cloud object storage like Amazon S3).
>- **Schedule During Low-Traffic Hours:** Run heavy full backups during off-peak times (e.g., 2 AM to 5 AM) to reduce performance strain on production systems.
>- **Automate and Test Restores:** Validate backup files weekly by performing test restores on separate staging servers.
>- **Use Enterprise Tools:** Consider robust management tools like pgBackRest or Barman for parallelization, incremental backups, and encryption.  

Explore more at

- [PostgreSQL official - Chapter 26. Backup and Restore](https://www.postgresql.org/docs/current/backup.html) 🌟 **(Recommended)**
- [Blog - A better backup with PostgreSQL using pg_dump](https://www.commandprompt.com/blog/a_better_backup_with_postgresql_using_pg_dump/)
- [Reddit - pg_database_size is much much bigger than pg_dump](https://www.reddit.com/r/PostgreSQL/comments/80yzt1/pg_database_size_is_much_much_bigger_than_pg_dump/)
- [StackOverFlow - Improve pg dump&restore](https://stackoverflow.com/a/41402728)
- [Percona - PostgreSQL Backup Strategies for Enterprise-Grade Environments](https://www.percona.com/blog/postgresql-backup-strategy-enterprise-grade-environment/) 🌟 **(Recommended)**
- [Medium - PostgreSQL backup best practices — 15 essential PostgreSQL backup strategies for production systems](https://medium.com/@ngza5tqf/postgresql-backup-best-practices-15-essential-postgresql-backup-strategies-for-production-systems-dd230fb3f161) 🌟 **(Recommended)**
- [Wiki PostgreSQL - Automated Backup on Linux](https://wiki.postgresql.org/wiki/Automated_Backup_on_Linux) 🌟 **(Recommended)**
- [Medium - PostgreSQL Backup Showdown: pgBackRest vs Barman in Real-World HA Clusters](https://medium.com/@ukhore/postgresql-backup-showdown-pgbackrest-vs-barman-in-real-world-ha-clusters-e5c827f724a7)
### Use `pg_dump` for backup the database

1. Basic usage for dumping data with command

```bash
pg_dump dbname > dumpfile
```

But also, you want to specify the location, user or what database for dumping. Add flag or environment variable like

- `PGHOST` = `-h` : Host connection parameter
- `PGPORT` = `-p`: Port connection parameter
- `PGDATABSE` = `-d`: Database that use for connection
- `PGUSER` = `-U` : User that use for connection
- `PGPASSWORD` : Password parameter provide for connection
- `PGPASSFILE`: `passfile` that provide password for connection
- `-W, --password` : force password prompt (should happen automatically)

2. Manipulation output with `gzip` or `compression`

*Use gzip for compressing*

```bash
pg_dump dbname | gzip > filename.gz
```

Use `-F` for decide output type

```bash
pg_dump -F <type> dbname > filename

custom     c  -- custom-format archive                                      directory  d  -- directory-format archive                                   plain      p  -- plain-text SQL script                                     tar        t  -- tar-format archive  
```

Use `pg_dump` with parallel

```bash
pg_dump -j num -F d -f out.dir dbname
```

### Archive File System for backup

>[!question]
>When you decide to choose this method, make sure you know where location of data storage, how to connect and backup that on `server:server` or `geography`

You tar for compress your file_system, It will scale down your size to minimal

```bash
tar -cf backup.tar /usr/local/pgsql/data
```

>[!info]
>There are two restrictions, however, which make this method impractical, or at least inferior to the pg_dump method:
>1. The database server _must_ be shut down in order to get a usable backup. Half-way measures such as disallowing all connections will _not_ work (in part because `tar` and similar tools do not take an atomic snapshot of the state of the file system, but also because of internal buffering within the server). Information about stopping the server can be found in [Section 19.5](https://www.postgresql.org/docs/current/server-shutdown.html "19.5. Shutting Down the Server"). Needless to say, you also need to shut down the server before restoring the data.
>2. If you have dug into the details of the file system layout of the database, you might be tempted to try to back up or restore only certain individual tables or databases from their respective files or directories. This will _not_ work because the information contained in these files is not usable without the commit log files, `pg_xact/*`, which contain the commit status of all transactions. A table file is only usable with this information. Of course it is also impossible to restore only a table and the associated `pg_xact` data because that would render all other tables in the database cluster useless. So file system backups only work for complete backup and restoration of an entire database cluster.

Related documentation:

- [File System Level Backup](https://www.postgresql.org/docs/current/backup-file.html#BACKUP-FILE)
### Backup Script for PostgreSQL Cluster

```bash
#!/bin/bash

# PostgreSQL connection information
DB_USER="DB_USER"
DB_PASSWORD="DB_PASSWORD"
DB_HOST="DB_HOST"
DB_PORT="DB_PORT"

# MinIO connection information
MINIO_ALIAS="MINIO_ALIAS"
MINIO_BUCKET="MINIO_BUCKET"

# Get a list of all databases
DATABASES=$(PGPASSWORD=$DB_PASSWORD psql -U $DB_USER -h $DB_HOST -p $DB_PORT -d postgres -t -c "SELECT datname FROM pg_database WHERE datistemplate = false;")

# Backup each database
for DB_NAME in $DATABASES; do
    DB_NAME=$(echo $DB_NAME | xargs)  # Trim leading/trailing whitespace
    BACKUP_FILE="${DB_NAME}_backup.dump"
    
    echo "Backing up database: $DB_NAME"
    PGPASSWORD=$DB_PASSWORD pg_dump -U $DB_USER -h $DB_HOST -p $DB_PORT -d $DB_NAME -F c -b -v -f $BACKUP_FILE
    
    # Upload to MinIO
    echo "Uploading $BACKUP_FILE to MinIO"
    mc cp $BACKUP_FILE $MINIO_ALIAS/$MINIO_BUCKET/$BACKUP_FILE
    
    # Optionally remove the local backup file
    rm $BACKUP_FILE
done

echo "All databases backed up and uploaded to MinIO."
```

## Restore database

>[!info]
>Mapping backup and restore methods will have appropriate and corresponding methods

### Basic usage

On this situation, your backup is raw SQL file. You just use `pgsql` for restoring, but before that removing and create a new database again

```bash
psql -c "DROP DATABASE <name>;"
psql -c "CREATE DATABSE <name>;"

psql -d <name> < /var/backup/file

# OR you can use pipe for migrate from host1 -> host2
pg_dump -h host1 dbname | psql -h host2 dbname
```

### Manipulate compress situation

1. Use `gzip`

You can use `gzip` with `-d` or `--decompress` to extract the backup, or you can use `gunzip` with compatible functionality

```bash
gzip -d filename.gz | psql dbname

# or
gunzip -c filename.gz | psql dbname

# or

cat filename.gz | gunzip | psql dbname

```

2. Use `-F` flag to compress

On this situation, you use customize dump, It will not exist on `raw` SQL, you must be used `pg_restore` for instead

```bash
pg_restore -d dbname filename
```

3. For dump with multiple thread, you can do same thing with restore with `-j` flag 

```bash
pg_restore -j num -d dbname filename
```

## Health-Check for Docker or Kubernetes

You can use command `pg_isready` for health-check container before bring up

```bash
pg_isready -U $${POSTGRES_USER} -d $${POSTGRES_DB}
```

## Monitor dump and restore progress

By default, when you use `pg_dump` for dumping database or `psql`, `pg_restore` for restoring your database, you will become blindly and not know how much time to wait for these processes. Therefore, you have reason for handling it by adding 3rd party tool to intercept how long it becoming success by

- [Man7 - pv](https://man7.org/linux/man-pages/man1/pv.1.html)
- [Geekforgeeks - pv command in Linux with Examples](https://www.geeksforgeeks.org/linux-unix/pv-command-in-linux-with-examples/)
- [Medium - Back and restore of a PostgreSQL database](https://medium.com/@davidfava/back-and-restore-of-a-postgresql-database-7c5e1d34f750)
- [GitHub - pv_dump.sh](https://gist.github.com/kmatt/2783910)

First of all, you need to install `pv` command

```bash
sudo apt install pv -y
```

Now you can execution backup and restore with view your process when executing these actions

```bash
# backup with pg_dump
PGPASSWORD="postgrespw" \
pg_dump -U postgres -h localhost DATABASE |\
pv -c -s $(psql -h localhost -U postgres -tc "SELECT pg_database_size('DATABASE')") -N dump |\
gzip > DATABASE.sql.gz

# restore with psql
pv mydatabase_dump.sql | psql -h localhost -U myuser -d mydatabase

# restore with pg_restore (used for customize format)
pv mydatabase_dump.dump | pg_restore -h localhost -U myuser -d mydatabase
```

## `psql` commands cheatsheet

You need to install `postgresql-client` for using `psql` in your host. If you want to explore more, double-check more commands at [postgres-cheatsheet.md](https://gist.github.com/Kartones/dd3ff5ec5ea238d4c546)

```bash
# List database
postgres=# \l

# Turn on mode easier for read
postgres=# \x on

# List tables and views from current schema
postgres=# \dt

# List tables and views from specific schemas
postgres=# \dt <schema_name>.*

# List tables but with pattern
postgres=# \dt emp* # start with "emp"
postgres=# \dt *sal* # contain *sal*

# List information in specific table
postgres=# \d <table_name>

# List extension on database
postgres=# \dx
postgres=# \dx+ # more information

# List user on database
postgres=# \du

# List schema in PostgreSQL
postgres=# \dn
postgres=# \dn+ # more information

# List all function
postgres=# \df
postgres=# \df+

# View function
postgres=# \sf function_name

# edit function
postgres=# \ef function_name

# List trigger on specific table
postgres=# \dS your_table_name
```

# Helpful SQL Queries

![[meme-awesome.png|center]]

## Create PostgreSQL User

Explore more methodologies at

- [Medium - Creating user, database and adding access on PostgreSQL](https://medium.com/coding-blocks/creating-user-database-and-adding-access-on-postgresql-8bfcd2f4a91e)
- [StrongDM - How to Create a Postgres User (Step-by-Step Tutorial)](https://www.strongdm.com/blog/postgres-create-user)
- [StackOverFlow - Why am I getting a permission denied error for schema public on pgAdmin 4?](https://stackoverflow.com/questions/67276391/why-am-i-getting-a-permission-denied-error-for-schema-public-on-pgadmin-4)

```sql
# Create user with password
	CREATE USER your_new_username WITH ENCRYPTED PASSWORD 'your_new_password';

# Grant all permission
GRANT ALL PRIVILEGES ON DATABASE your_database_name TO your_new_username;

# Grant schema permission for user (consider with pg15)
GRANT ALL ON SCHEMA public TO your_new_username;

# Grant owner database for user (consider with pg15)
ALTER DATABASE your_database_name OWNER TO your_new_username;
```

## Common query for CRUD

```sql
-- Create a table for Nintendo characters
CREATE TABLE nintendo_characters (
    character_id SERIAL PRIMARY KEY, -- Unique identifier for each character
    name VARCHAR(50) NOT NULL,       -- Name of the character
    game_series VARCHAR(50),         -- Game series the character belongs to
    debut_year INT,                  -- Year the character debuted
    description TEXT,                -- Brief description of the character
    is_playable BOOLEAN DEFAULT TRUE -- Whether the character is playable
);

-- Insert some example characters
INSERT INTO nintendo_characters (name, game_series, debut_year, description, is_playable)
VALUES
    ('Mario', 'Super Mario', 1981, 'The iconic plumber and hero of the Mushroom Kingdom.', TRUE),
    ('Link', 'The Legend of Zelda', 1986, 'A courageous hero tasked with saving Hyrule.', TRUE);

INSERT INTO nintendo_characters (name, game_series, debut_year, description, is_playable)
VALUES ('Bowser', 'Super Mario', 1985, 'The King of the Koopas and Mario\'s arch-nemesis.', FALSE);

-- Select all rows to verify the table creation and data insertion
SELECT * FROM nintendo_characters;

-- Update the row
UPDATE nintendo_characters
SET description = 'The legendary hero of Hyrule wielding the Master Sword.'
WHERE character_id = 2; -- Targets Link

--- Delete the row
DELETE FROM nintendo_characters
WHERE name = 'Bowser';
```

## Show all configuration of runtime

```bash
# Display all current run-time configuration parameter
SHOW ALL;

# Or but more detail
SELECT name, setting, unit, category, short_desc, source FROM pg_settings;

# Find the specific one in table pg_settings of postgres datbase
# E.g
# To see the log setting
SELECT name, setting FROM pg_settings WHERE name LIKE 'log%';

# To see the max_connections
SELECT name, setting FROM pg_settings WHERE name LIKE 'max_connections%';
```

## Locate the `postgresql` configuration

```sql
# Find main configuration of postgresql
SHOW config_file;

# Find connection configuration file
SHOW hba_files;
```

## List the schema in particular database

```sql
SELECT schema_name FROM information_schema.schemata;
```
## Delete and close all connection for specify database

>[!info]
>Usual use this one for delete or truncate database

```sql
SELECT pg_terminate_backend(pid)
FROM pg_stat_activity
WHERE datname = '<TARGET_DB_NAME>' AND pid != pg_backend_pid()
AND leader_pid IS NULL;
```

## Show running query

```sql
# See Active Connections and Running Queries
SELECT pid, age(clock_timestamp(), query_start), usename, query 
FROM pg_stat_activity 
WHERE query != '<IDLE>' AND query NOT ILIKE '%pg_stat_activity%' 
ORDER BY query_start desc;

SELECT pid, age(clock_timestamp(), query_start), usename, query, state
FROM pg_stat_activity
WHERE state != 'idle' AND query NOT LIKE '%pg_stat_activity%';

# Get Running Queries (And Lock statuses) in PostgreSQL
SELECT S.pid, age(clock_timestamp(), query_start), usename, query, L.mode, L.locktype, L.granted FROM pg_stat_activity S inner join pg_locks L on S.pid = L.pid order by L.granted, L.pid DESC;
```

## Check Size of your Table

```sql
SELECT relname AS table_name,
       pg_size_pretty(pg_total_relation_size(c.oid)) AS total_size
FROM pg_class c
LEFT JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE n.nspname = 'public' AND c.relkind = 'r'
ORDER BY pg_total_relation_size(c.oid) DESC;
```

## Show the query of application reservation

```sql
SELECT application_name, client_addr, count(*) 
FROM pg_stat_activity 
GROUP BY application_name, client_addr 
ORDER BY count DESC;
```

## Show Idle query information of application reservation

```sql
SELECT
    pid,
    datname,
    usename,
    application_name,
    client_addr,
    state,
    now() - state_change AS idle_duration,
    query
FROM
    pg_stat_activity
WHERE
    state = 'idle'
ORDER BY
    idle_duration DESC;
```
## Kill query

```sql
# Kill running query
SELECT pg_cancel_backend(procpid);

# Kill idle query
SELECT pg_terminate_backend(procpid);
```

# Setup PosgreSQL with Ansible

>[!summary]
>This progress will setup the `postgresql`, configure for `postgresql` for remote access on docker image

![[thumbnail-ansible-postgresql.png]]

For running to set up `postgresql` in VM. Go for it with commands

**Notice:**

- Upgrading your specify hosts from `hosts` file and verify `ssh-key` with your `ssh-agent`

```bash
#!/bin/bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/<YOUR_SSH_KEY>
ansible <YOUR_HOSTS> -i inventories/hosts -m ping (200 Succeed - Moving to next step)
```

- Deprecated: Configuration your `pg_hba.conf` and `postgresql.conf` on templates folder --> Changing into use `PostgreSQL` database inside container but this `pg_hba` & `postgresql.conf` still work if you find the right path to mounting.
- Running the ansible for setup postgresql and configure your postgresql. This configuration will put inside `YAML` style and refer with this article to deployment via `ansible`

	1. [[Awesome Ansible#In Docker|PostgreSQL in Docker with Ansible]]
	2. [[Awesome Ansible#In VM|PostgreSQL in host with Ansible]]

```bash
#!/bin/bash
ansible-playbook -i inventories/hosts --extra-vars name_machine=deal_platform --tags update general-tasks.yaml
ansible-playbook -i inventories/hosts --extra-vars name_machine=deal_platform --tags install general-tasks.yaml
ansible-playbook -i inventories/hosts --tags install_psql postgres_docker_tasks.yaml
```
# Monitoring Performance

>[!quote]
>*Thanks for [Dmitry Romanoff](https://dev.to/dm8ry) who posted this article, which help me optimize the effort to find out the way to doing statistic jobs for PostgreSQL queries and make it to dashboard for monitoring for whole database*
>
>▶️ ▶️  [Main Article: Proactive PostgreSQL Database(s) Performance Scanner](https://dev.to/dm8ry/proactive-postgresql-databases-performance-scanner-4cd9) 

>[!done]
>Beside the main scripting, I have make some research about MySQL and PostgreSQL in Azure Services and find out how to monitoring and doing statistic for queries. You can go and check it 
>
>▶️ ▶️  [Integration Performance Query for MySQL or PostgreSQL](https://hackmd.io/@XeusNguyen/ry_nbYBxh)

Down below is about script which contributed by Dmitry about tuning performance and monitoring queries with PostgreSQL

```bash
#!/bin/bash

##########################################################
#
# Proactive PostgreSQL DB Performance Scanner
#
# Purpose: Connect to the PostgreSQL DB instance
#          and run a set of queries
#          to find problematic performance patterns
# 
# Provide the output in the format:
#
# DateTime:
# Environment:
# Issue:
# Evidence:
# Recommendation:
#
# Date: 04-Jan-2023
#
# Author: Dmitry
#
###########################################################

mainProcessor()
{

inpHost="${1}"
inpPort="${2}"
inpDBusername="${3}"
inpDBname="${4}"
sql_query="${5}"
sql_query_extra="${6}"
probe="${7}"
the_environment="${8}"
issue="${9}"
recommendation="${10}"
the_line="${11}"

if [ -z "$inpHost" ] || [ -z "$inpPort" ] || [ -z "$inpDBusername" ] || [ -z "$inpDBname" ]
then
  echo "Error: not populated parameters!"
  exit 3
fi

answer=$(psql -h $inpHost -p $inpPort -U $inpDBusername -d $inpDBname -c "$sql_query")

nRowsReturned=`echo $answer | grep wvw | wc -l`

if [ -z "$sql_query_extra" ]
then
      evidence=""
else
      evidence=$(psql -h $inpHost -p $inpPort -U $inpDBusername -d $inpDBname -c "$sql_query_extra")
fi 

if [ "$nRowsReturned" -gt "0" ]; then

current_datetime=`date +"%Y%m%d_%H%M%S"`
echo " "
echo "$probe"
echo "DateTime: $current_datetime"
echo "Environment: $the_environment"
echo "Issue: $issue" 
echo "Details:"
echo "$answer"

if [ ! -z "$evidence" ]
then
  echo "Evidence:"
  echo "$evidence"
fi

echo "Recommendation: $recommendation"
echo " "
echo "$the_line"

fi

}

helpFunction()
{
   echo ""
   echo "Usage: $0 -h hostname -p port -U db_username -d db_name"
   echo -e "\t-h Postgres hostname"
   echo -e "\t-p Postgers port"
   echo -e "\t-U Postgres DB username"
   echo -e "\t-d Postgres DB name"
   echo -e " "
   exit 1 # Exit script after printing help
}

while getopts "h:p:U:d:" opt
do
   case "$opt" in
      h ) inpHost="$OPTARG" ;;
      p ) inpPort="$OPTARG" ;;
      U ) inpDBusername="$OPTARG" ;;
      d ) inpDBname="$OPTARG" ;;
      ? ) helpFunction ;; # Print helpFunction in case parameter is non-existent
   esac
done

# Print helpFunction in case parameters are empty
if [ -z "$inpHost" ] || [ -z "$inpPort" ] || [ -z "$inpDBusername" ] || [ -z "$inpDBname" ] 
then
   echo "Some or all of the parameters are empty";
   helpFunction
fi

echo " "
echo "Proactive PG DB Performance Scanner"
echo " "

the_line=" === === === === === === === === === === === === === === === "

echo "$the_line"

query_lenght_to_print=2048

the_environment="Host:$inpHost; Port:$inpPort; DB_Username:$inpDBusername; DB_Name: $inpDBname"

DBVersion=$(psql -h $inpHost -p $inpPort -U $inpDBusername -d $inpDBname -t -c "select version(); ")

DBVersion_Num=`echo $DBVersion | awk ' { print $2 } '`

# Check that pg_stat_statements is enabled and populated

n_check=$(psql -h $inpHost -p $inpPort -U $inpDBusername -d $inpDBname -qtX << EOF
select count(1) from information_schema.tables where table_name = 'pg_stat_statements';
EOF
)

n_check=`echo $n_check | xargs`

if [ "$n_check" -eq "0" ]; then
    echo "The pg_stat_statements table does not exist. Please enable pg_stat_statements to be populated with recs."
    echo " "
    exit 1
fi

n_rows_pg_stat_statements=$(psql -h $inpHost -p $inpPort -U $inpDBusername -d $inpDBname -qtX << EOF
select count(1) n_rows_pg_stat_statements
  from pg_stat_statements
EOF
)

n_rows_pg_stat_statements=`echo $n_rows_pg_stat_statements | xargs`

if [ "$n_rows_pg_stat_statements" -eq "0" ]; then
    echo "The pg_stat_statements table is empty. Please enable pg_stat_statements. It should be populated with recs."
    echo " "
    exit 1
fi

#################################################################################################

############### probe 1

n_threshold=10

probe="Check the databases having more than $n_threshold active connections"
issue="It were found databases with the high number of active connections"
recommendation="Check why Customers open so many active connections. It may be wrong configuration or unusual application pattern."

sql_query="
select datname, count(1) num_of_active_connections, 'wvw' chk
from pg_stat_activity
where datname!='' and state!='idle'
group by datname
having count(1)>$n_threshold
order by 2 desc
"

sql_query_extra="
select datname, state, client_addr, client_hostname, substr(query, 1, $query_lenght_to_print) query
from pg_stat_activity
where state!='idle' and datname in (
select datname
from
 (
  select datname, count(1) num_of_active_sessions
    from pg_stat_activity
   where state!='idle' and datname!=''
   group by 1
  having count(1)>0
 ) M
)
order by 1, 5
"

mainProcessor "$inpHost" "$inpPort" "$inpDBusername" "$inpDBname" "$sql_query" "$sql_query_extra" "$probe" \
              "$the_environment" "$issue" "$recommendation" "$the_line"

############### probe 2

n_threshold=30

probe="Check DB queries that take more than $n_threshold seconds"
issue="Long-running queries"
recommendation="Check why the query/queries take so much time. It maybe it's heavy non-optimized query. Maybe it's unusual application pattern. "

sql_query="
select
    now()-query_start as runtime,
    pid as process_id,
    datname as db_name,
    client_addr,
    client_hostname,
    substr(query, 1, $query_lenght_to_print) query,
    'wvw' chk
from pg_stat_activity
where state!='idle' and datname!=''
and now() - query_start > '$n_threshold seconds'::interval
order by 1 desc;
"

sql_query_extra=""

mainProcessor "$inpHost" "$inpPort" "$inpDBusername" "$inpDBname" "$sql_query" "$sql_query_extra" "$probe" \
              "$the_environment" "$issue" "$recommendation" "$the_line"


############### probe 3

n_threshold=2000

probe="Check in the pg_stat_statements DB queries that take more than $n_threshold ms"
issue="Long-running queries"
recommendation="Check why the query/queries take so much time. It may be it is a heavy non-optimized query. Maybe it's an unusual application pattern."

if [[ $DBVersion_Num == "11"*  || $DBVersion_Num == "12"* ]] ; then

sql_query="
SELECT
        pss.userid,
        pss.dbid,
        pd.datname as db_name,
        round(pss.total_time::numeric, 2) as total_time,
        pss.calls,
        round(pss.mean_time::numeric, 0) as mean,
        substr(pss.query, 1, $query_lenght_to_print) query,
        'wvw' chk
FROM pg_stat_statements pss, pg_database pd
WHERE pd.oid=pss.dbid
and round(pss.mean_time::numeric, 0) > $n_threshold
ORDER BY round(pss.mean_time::numeric, 0) desc
LIMIT 30;
"

else

sql_query="
SELECT
        pss.userid,
        pss.dbid,
        pd.datname as db_name,
        round((pss.total_exec_time + pss.total_plan_time)::numeric, 2) as total_time,
        pss.calls,
        round((pss.mean_exec_time+pss.mean_plan_time)::numeric, 0) as mean,
        substr(pss.query, 1, $query_lenght_to_print) query,
        'wvw' chk
FROM pg_stat_statements pss, pg_database pd
WHERE pd.oid=pss.dbid
and round((pss.mean_exec_time+pss.mean_plan_time)::numeric, 0) > $n_threshold
ORDER BY round((pss.mean_exec_time+pss.mean_plan_time)::numeric, 0) desc
LIMIT 30;
"

fi

sql_query_extra=""

mainProcessor "$inpHost" "$inpPort" "$inpDBusername" "$inpDBname" "$sql_query" "$sql_query_extra" "$probe" \
              "$the_environment" "$issue" "$recommendation" "$the_line"

############### probe 4

n_threshold=10

probe="Check the queries that occupy more than $n_threshold % of a CPU"
issue="Query/queries that utilize significant portion of CPU"
recommendation="Check why the query/queries take a significant portion of the CPU. Maybe it takes significant time. Maybe it's running too frequently. Try to analyze why this DB query takes a significant part of the CPU."

if [[ $DBVersion_Num == "11"*  || $DBVersion_Num == "12"* ]] ; then

sql_query="
select M.*, 'wvw' chk
from
(SELECT
        pss.userid,
        pss.dbid,
        pd.datname as db_name,
        round(pss.total_time::numeric, 2) as total_time,
        pss.calls,
        round(pss.mean_time::numeric, 2) as mean,
        round((100 * pss.total_time / sum(pss.total_time::numeric) OVER ())::numeric, 2) as cpu_portion_pctg,
        substr(pss.query, 1, $query_lenght_to_print) query
FROM pg_stat_statements pss, pg_database pd
WHERE pd.oid=pss.dbid
ORDER BY pss.total_time
DESC LIMIT 30) M
where cpu_portion_pctg > $n_threshold;
"

else

sql_query="
select M.*, 'wvw' chk
from
(SELECT
        pss.userid,
        pss.dbid,
        pd.datname as db_name,
        round((pss.total_exec_time + pss.total_plan_time)::numeric, 2) as total_time,
        pss.calls,
        round((pss.mean_exec_time+pss.mean_plan_time)::numeric, 2) as mean,
        round((100 * (pss.total_exec_time + pss.total_plan_time) / sum((pss.total_exec_time + pss.total_plan_time)::numeric) OVER ())::numeric, 2) as cpu_portion_pctg,
        substr(pss.query, 1, $query_lenght_to_print) query
FROM pg_stat_statements pss, pg_database pd
WHERE pd.oid=pss.dbid
ORDER BY (pss.total_exec_time + pss.total_plan_time)
DESC LIMIT 30) M
where cpu_portion_pctg > $n_threshold;
"

fi

sql_query_extra=""

mainProcessor "$inpHost" "$inpPort" "$inpDBusername" "$inpDBname" "$sql_query" "$sql_query_extra" "$probe" \
              "$the_environment" "$issue" "$recommendation" "$the_line"

############### probe 5

n_threshold=1000

probe="Check DB queries that run more than $n_threshold times per second"
issue="Too frequent DB queries"
recommendation="Check why the query/queries run so frequent. Maybe it's pointing to some abnormal pattern. "

sql_query="
select M.*, 'wvw' chk
from
(with
a as (select dbid, queryid, query, calls s from pg_stat_statements),
b as (select dbid, queryid, query, calls s from pg_stat_statements, pg_sleep(1))
select
        pd.datname as db_name,
        substr(a.query, 1, $query_lenght_to_print) as the_query,
        sum(b.s-a.s) as runs_per_second
from a, b, pg_database pd
where
  a.dbid= b.dbid
and
  a.queryid = b.queryid
and
  pd.oid=a.dbid
and
  pd.datname not in ('postgres')
group by 1, 2
having sum(b.s-a.s) > $n_threshold
order by 3 desc) M;
"

sql_query_extra=""

mainProcessor "$inpHost" "$inpPort" "$inpDBusername" "$inpDBname" "$sql_query" "$sql_query_extra" "$probe" \
              "$the_environment" "$issue" "$recommendation" "$the_line"

############### probe 6

n_threshold=5

probe="Actual connections to Max connections ratio (Threshold=$n_threshold)"
issue="Too high ratio of actual connections to max connections"
recommendation="Check that there is enough connection slots."

sql_query="
select  a connection_slots_occupied,
        b max_connections,
        round((a.actual_connections::float/nullif(b.max_connections::float,0))::numeric*100, 2) the_ratio,
        'wvw' chk
        from
        (select count(1) as actual_connections from pg_stat_activity) a,
        (select setting as max_connections from pg_settings where name='max_connections') b
 where round((a.actual_connections::float/nullif(b.max_connections::float,0))::numeric*100, 2) > $n_threshold;
"

sql_query_extra="
select datname, substr(query, 1, $query_lenght_to_print) query, count(1) num_of_allocated_connection_slots
  from pg_stat_activity
  group by 1, 2
  having count(1) > 5
  order by 3 desc;
"

mainProcessor "$inpHost" "$inpPort" "$inpDBusername" "$inpDBname" "$sql_query" "$sql_query_extra" "$probe" \
              "$the_environment" "$issue" "$recommendation" "$the_line"

############### probe 7

n_threshold=5

probe="The query/queries that allocates/allocate the most connection slots (Threshold=$n_threshold)"
issue="The most of connection slots are occupied by single query"
recommendation="It maybe configuration issue. It looks suspicious. because single query occupies the most connection slots of the DB instance"

sql_query="
select
  round((M.num_of_allocated_connection_slots_by_the_query::float/nullif(M.tot_allocated_slots::float,0))::numeric*100, 2) pctg,
  M.*
from
(select
      substr(query, 1, $query_lenght_to_print) query,
      count(1) num_of_allocated_connection_slots_by_the_query,
      (select count(1) as n from pg_stat_activity) tot_allocated_slots,
      'wvw' chk
  from
      pg_stat_activity
group by 1, 3
having count(1) > $n_threshold
order by 2 desc) M;
"

sql_query_extra=""

mainProcessor "$inpHost" "$inpPort" "$inpDBusername" "$inpDBname" "$sql_query" "$sql_query_extra" "$probe" \
              "$the_environment" "$issue" "$recommendation" "$the_line"

echo " "

######################################
#
# End
#
######################################
```
