---
title: Awesome Linux Shell Commands
tags:
  - awesome
  - linux
  - command
  - helpful
  - usage
description: "Cheat sheet of Linux shell commands and pipes, from awk, curl, find, grep, jq, sed and tar to admin tools like chmod, fdisk, iostat, journalctl and lsblk."
---

![[icon-linux.svg|center|450]]
>[!info]
>Place to archive and snapshot the incredible command or pipe command with Linux OS platform such as Debian, Ubuntu, CentOS, ...

If you want to check the command with cheatsheet on your terminal, I recommend you to double-check at website [cheat.sh](https://cheat.sh/) or use `curl`

```bash
# main-page
curl cheat.sh/<command-want-to-explore>

# another-one
curl cht.sh/<command-want-to-explore>
```

If you want alternative version, I would say you prefer to [tldr](https://github.com/tldr-pages/tldr)

```bash
# Install with pip
pip install tldr

# Usage
tldr <command-want-to-explore>
```
# In-house Commands

## Common

### `awk`

Skip first line Usually header when you use `awk` to print column variables

```bash
awk 'NR>1 {print $3}'
```

Get the last param when seperate by `/` or any symbol, you can use `F` and `$NF` to get the result

```bash
awk -F/ '{print $NF}'
```

For complex example, you can parse your certificate format into string with command below

```bash
awk '{printf "%s%s", (NR==1 ? "" : "\\n"), $0}' certificate.crt

---
# output: -----BEGIN CERTIFICATE-----\nMIIFdzCCBF+gAwIBAgIQE...\nMIIFdzCCBF+gAwIBAgIQE...\n-----END CERTIFICATE-----
```

Or you can combine `awk` in your pipe command like

```bash
echo -n "base64_cert" | base64 -d | awk '{printf "%s%s", (NR==1 ? "" : "\\n"), $0}' | tr -d '\r'
```
### `cat`

Explore more about `cat` command and utilities

- [StackOverFlow - How does "cat << EOF" work in bash?](https://stackoverflow.com/questions/2500436/how-does-cat-eof-work-in-bash)
- [StackOverFlow - How to read from a file or standard input in Bash](https://stackoverflow.com/questions/6980090/how-to-read-from-a-file-or-standard-input-in-bash)
- [Unix & Linux Stack Exchange - Format output of xargs](https://unix.stackexchange.com/questions/89130/format-output-of-xargs)

### `curl` and `wget`

This is one of most useful command when you work with HTTP request for testing, download or handle manything in pipe command. Explore via cheatsheet

- [Linuxize - curl cheatsheet](https://linuxize.com/cheatsheet/curl/)
- [DevHint - curl cheatsheet](https://devhints.io/curl)
- [DigitalOcean - How to Download Files with cURL](https://www.digitalocean.com/community/tutorials/workflow-downloading-files-curl)
- [Curl.se - The Art Of Scripting HTTP Requests Using curl](https://curl.se/docs/httpscripting.html)

You can use `curl` with simple behavior with single flag option like

```bash
# Request to show the header with request
curl -i url
# Request to show the header only
curl -I url
# Request with Method
curl -X GET/POST/OPTION/PUT/DELETE url
# Request with verbose
curl -v url
# Request with output (Download) as customfile
curl -o file-name url
# Request with output (Download) as original file
curl -O url
# Request with redirect to follow
curl -L url
# Request with silent
curl -s url
# Request with spefic header (Header, Authorization, Content-Type, ...)
curl -H "Header: Value" url
# Request with cookies (key_value, or file )
curl -b "name=value" url
curl -b cookie.txt url
# Request to save cookies
curl -c cookie.txt url
# Request to insecure (Not https check)
curl -k url
# curl for baic auth
curl -u auth:pass url
# Request with Cert
curl --cacert cacert.crt --cert client.crt --key client.key
# Request with Proxy, format: <[+]host:port:addr[,addr]...> (Resolve the host+port to this address)
# ref: https://docs.acquia.com/acquia-cloud-platform/help/92831-use-curls-resolve-option-pin-request-ip-address
curl --resolve example.internal:80:127.0.0.1 http://example.internal
```

But the think make `curl` become powerful because it can combine these flag to each others and here some useful command

```bash
# Use to read and output the content file to shell (combine them with anything use can use like bash, sh, tar, pbcopy, ...), it will show error and support redirect in silent mode
curl -sSLf url | bash

# Download and decompress file on the fly
curl -L https://example.com/archive.tar.gz | tar xzf -

# Download file for file (GitHub Packages or any repository)
curl -sSLO https://example.com/archive.tar.gz
curl -sSLo archive.tar.gz https://example.com/archive_x84_x64.tar.gz
```

Others `curl`, you can use `wget` to download file with same behavior because in some situation both of them are not available, you can use others one. Explore more about `wget` here

- [GistHub - wget.sh](https://gist.github.com/Dammmien/4af98e05f9c51c2da007cc70d62bf562)
- [Linuxize - wget cheatsheet](https://linuxize.com/cheatsheet/wget/)

```bash
# Download a file in silent mode (quiet)
wget -q url

# Download a file and output to custom name
wget -O file-download url

# Download recursive
wget -r URL

# Run on the verbose option
wget -v url

# The common pattern usually apply (tar, bash)
wget -qO file-download url | tar -xzf file-download
# On the fly download and decompress
wget -qO- url | bash
wget -q -O - URL | tar -xzf - -C /path
```
### `du` 

You can use `du` command for list all size inside your directory

```bash
# List folder only
du -csh /home/xeusnguyen

# List file inside
du -csh /home/xeusnguyen/*

# List down the size in root directory with sort
# - h: Prints sizes in human-readable format (KB, MB, GB).
# - --max-depth=1: Summarizes only top-level directories under `/` so the output isn't flooded.
# - 2>/dev/null: Silences `Permission denied` or `/proc` read errors.
# - sort -hr: Sorts the human-readable numbers in reverse (largest first).
# -x, --one-file-system    skip directories on different file systems
du -h --max-depth=1 / 2>/dev/null | sort -hr
du -xh --max-depth=1 / 2>/dev/null | sort -hr
du -xh / 2>/dev/null | sort -hr | head -n 15
```

### `echo`

Decode string with specify unicode-escaped with `-e` flag, read more at: [StackOverFlow - How to convert \uXXXX unicode to UTF-8 using console tools in *nix](https://stackoverflow.com/questions/8795702/how-to-convert-uxxxx-unicode-to-utf-8-using-console-tools-in-nix)

>[!note]
>You can use `uni2ascii` for instead if you want to integrate with 3rd party

```bash
echo -e "unicode-string"
```

### `find`

Find the folder with find base on the regex format

```bash
find . -maxdepth 1 -type d -regex '.*/azp/_work/\d+$'
```

Find directory in current location but expose that in format `ls`

```bash
find . -type d -ls
```

Find the file or directory to provide you last in path of file and directory

```bash
find . -maxdepth 2 -type d | awk -F/ '{print $NF}'
```
### `grep`

Explore more example with `grep` via

- [Internet - grep Flags – The Good Stuff](https://zwischenzugs.com/2022/02/02/grep-flags-the-good-stuff/)

Use grep with exclude by `-v` flag

```bash
grep -v "dotnet" .
```

To grep include multiple word

>[!info]
>Use `-i` flag to execute that. Especially add with `\|` symbol between two words. Read more at: [How to Grep for Multiple Strings, Patterns or Words](https://phoenixnap.com/kb/grep-multiple-strings), extending with multiple situations **(HELPFUL)**

```bash
grep -i "Hostname\|Port"
```

### `jq`

List of articles relate `jq` with helpful solution

- [5 Useful jq Commands to Parse JSON on the CLI](https://www.fabian-kleiser.de/blog/5-useful-jq-commands-parse-json-cli/)
- [zendesk  - jq cheatsheet](https://www.fabian-kleiser.de/blog/5-useful-jq-commands-parse-json-cli/)
- [cheat.sh/jq](https://cheat.sh/jq)
- [jq 1.7 Manual](https://jqlang.github.io/jq/manual/)

You can use `jq` to select multiple variable

```bash
cat app.json | jq -r '.expo | .name, .version' 
```

You can use `jq` to select multiple variable and concat that to one string

```bash
cat app.json | jq -r '(.expo.name + "." + .expo.version)'
```

You can use `jq` with variable to pass through from command or define to your jq

```bash
# Good way
curl -H "PRIVATE-TOKEN: $PRIVATE_GLAB_TOKEN" "https://gitlab.com/api/v4/users/$GLAB_USER_ID/contributed_projects" | jq --arg REPO_CHECKED_NAME "$REPO_CHECKED_NAME" '.[] | select(.name == $REPO_CHECKED_NAME) | .id'

# Trick way
curl -H "PRIVATE-TOKEN: $PRIVATE_GLAB_TOKEN" "https://gitlab.com/api/v4/users/$GLAB_USER_ID/contributed_projects" | jq '.[] | select(.name == "'${REPO_CHECKED_NAME}'") | .id'
```

`jq` support for another arg like `json`, you can try to concat object this one with your existence object. Explore more at [Add an object to existing JSON using jq](https://www.petermekhaeil.com/til/jq-append-json/) and [Append JSON Objects using jq](https://stackoverflow.com/questions/51147753/append-json-objects-using-jq)

```bash
cat ~/config-bk.json | jq -r --argjson addon "$(cat ~/.docker/config.json | jq -r ".auths")" '.auths+=$addon'
```

Convert json to string for multiple purpose

```bash
cat file.json | jq -c | jq -R
```

Get first keys in list object with `jq`

```bash
cat config-bk.json | jq  'keys[]'
```

Select the keys if value of a field is "auto". Explore at [Select the keys if value of a field is "auto"](https://unix.stackexchange.com/questions/719877/select-the-keys-if-value-of-a-field-is-auto)

```bash
# Get the object with value = auto
jq 'map_values(select(.value == "auto"))' file
# Get key with same situation
jq -r 'map_values(select(.value == "auto"))|keys[]' file
```

If you wanna encode URL with `jq`, you can follow this

```bash
# use for encode
jq --slurp --raw-input --raw-output @uri <(printf 'http://example.com/E = mc^2')
```

In the situation, if you want to decode `jwt` token, you can try with `jq`

```bash
jq -R 'split(".") | .[1] | @base64d | fromjson' <<< "$1"
```

You wanna update the all of key match with your request with new value, you can use `walk` with `jq >= 1.7`. In the end, It will overwrite your current file with new value.

```bash
jq 'walk(if type == "object" then with_entries( if .key == "KEY_WANT_UPDATE" then .value = "NEW_VALUE" else . end ) else . end)' "/path/json/file" > "/path/json/file.tmp" \
        && mv "/path/json/file.tmp" "/path/json/file"
```

If you want to get pretty json in one line, you can use compact mode with `jq` like this one

```bash
# To print a JSON file into one line
jq -c . file.json

# To convert a multi-line string variable into one line
echo "$my_json_variable" | jq -c .
```
### `scp`

Documentation: [SCP Command in Linux {13 Examples}](https://phoenixnap.com/kb/linux-scp-command)

`scp` is protocol which permit use copy and transfer file from remote and local machine with bi-direction, or cp from remote to remote

```bash
# From local to remote
scp /path/file/local user@ip:/path/file/remote

# From remote to local
scp user@ip:/path/file/remote /path/file/local

# From remote to remote
scp user1@ip1:/path/file/remote1 user2@ip2:/path/file/remote2

# From remote to remote (but your machine is mediate)
scp -3 user1@ip1:/path/file/remote1 user2@ip2:/path/file/remote2
```

In some special case, you can integrate with option with your scp command to specific

**Different Port**: Usually `scp` use SSH (Port 22) to mediate help you secure transfer data through that port, but in other situation SSH not work in Port 22, you can use `-p` to specific

```bash
scp -p 2222 /path/file/local user@ip:/path/file/remote
```

**Recursive**: To copy whole folder, usually we use recursive mode and `scp` does have with `-r`

```bash
scp -r /path/folder/ user@ip:/path/file/remote
```

### `ssh`

Documentations and articles

- [Tecmint - How to Increase SSH Connection Timeout in Linux](https://www.tecmint.com/increase-ssh-connection-timeout/)

Use tunneling mode of `ssh` to reverse shell from remote to your local host

>[!info]
>Command below to port-forward from port `127.0.0.1:8080` from remote host and send the traffic to port `:8080` inside your host

```bash
ssh -N -L 8080:127.0.0.1:8080 -i /path/to/your/private_key <user>@<remote-host> -p <port-ssh> # Default ssh via port 22, use -p if you need to specific
```
### `sed`

Documentation

- [Sed cheatsheet](https://quickref.me/sed.html)
- [How to Use Sed to Find and Replace a String in a File](https://phoenixnap.com/kb/sed-replace)
- [Internet - Practical Shell Patterns I Actually Use](https://zwischenzugs.com/2022/01/04/practical-shell-patterns-i-actually-use/)
- [Cyberciti - How to use sed to find and replace text in files in Linux / Unix shell](https://www.cyberciti.biz/faq/how-to-use-sed-to-find-and-replace-text-in-files-in-linux-unix-shell/)

To replace a string in file with `sed`, you can use command with format

```bash
# Replace in file (Global)
sed -i 's/OLD/NEW/g' path/file #Replace string inside a file
```

To replace in the string, you can control action with

```bash
echo "[MASKED]" | sed -e "s/\[MASKED\]/123456789/g"
```

To replace the string with content return from executing command, you can use

```bash
sed -i 's/OLD/'$(echo $NEW)'/g' path/file
```

### `tr`

Use `tr` to delete with `-d` flag

```bash
tr -d "HostName:Port" # If find 2 word, seperate with space
tr -d "HostNamePort" # If find 2 word, no space add-on
```

Use `tr` to change space to colon, ` ` --> `:`

```bash
tr -s "[:blank:]" ":"
```

### `tree`

Print the sub-directory of folder with configuration level

```bash
tree -d -L 2 .
```

Print the sub file and folder with filter not include smt with `-I` option. Explore at [StackOverFlow - tree command for multiple includes and excludes](https://unix.stackexchange.com/questions/61074/tree-command-for-multiple-includes-and-excludes)

```bash
# With only
tree -a -L 1 -I .git

# With multiple
tree -a -L 1 -I '.git|.terraform.lock.hcl'
```

Print tree with combine full path, include and exclude pattern

```bash
tree -f -I "bin|unitTest" -P "*.[ch]|*.[ch]pp." your_dir/
```

### `tar`

When you want to extract or compress file into `tar.gz` format, you can use `tar` for handle this task

First of all, when you want to extract, you can use command

```bash
# List the path in tars, use -t flag
tar -ztf /file/example.tar.gz

# Use when it have gz (gunzip)
tar -xzf /file/example.tar.gz

# Use when it has only tar
tar -xz /file/example.tar

# If you want to strip the folder inside, e.g level 1 or level 2
tar -xzf /file/example.tar.gz --strip-components <level-number>

# If you want to output your extract to output
mkdir -p /folder/to/output # make sure folder exist
tar -xzf /file/example.tar.gz -C /folder/to/output

# If you want to extract only specific file in compress
tar -zxvf <tar filename> <file you want to extract>
```

Next, when you want to compress, you can use

```bash
# Use with file
tar -czf /file/to/compress.tar.gz file # Use can use multiple file

# Use to package folder
tar -czf /file/to/compress.tar.gz folder/*
```

At the end, when you want to see what inside the compress, you can use

```bash
tar -tvf /file/to/compress.tar.gz
```

### `unzip`

Same with `tar` command, `unzip` is one of popular command used to decompress zip format file, and sometime, you can use `unzip` instead `tar` to get more useful functionality, such as

```bash
# unzip only file inside zip file
# more information: https://unix.stackexchange.com/questions/14120/extract-only-a-specific-file-from-a-zipped-archive-to-a-given-directory
unzip -p archive.zip /path/to/zipped/file > /path/to/save/file

# unzip file to specific directory
unzip -d /path/to/destination archive.zip

# list files in zip file
unzip -l archive.zip
```

### `set` & `unset`

You can use `set` and `unset` command for set the environment variables, on-off history, error handler and moreover stuff. Read more at

- [Phoenixnap - Linux set Command & How to Use it](https://phoenixnap.com/kb/linux-set)
- [Cybercity - Unset manual](https://bash.cyberciti.biz/guide/Unset)

To handle environment setup

```bash
# display name and values of shell variables
set

# unset the environment variable
unset <environment_variables>
```

To on-off history (only active action)

```bash
# commands here won't be saved (active session)
set +o history # temporarily turn off history
set -o history # turn it back on

# Or use can use unset
unset HISTFILE

# Or use can set
HISTSIZE=0
```

More about this one at

- [StackOverFlow - Disable history in Linux](https://stackoverflow.com/questions/18663078/disable-history-in-linux)

To handle-error stuff, usually stay as `trap` function in linux, it's alternative version of `||` command. Explore more at [StackOverFlow](https://stackoverflow.com/questions/62387402/reuse-bash-error-handling-trap-logic-with-set-e-command-cannot-invoke-error)

```bash
# syntax
set -e

# usage
set -e
cat nonexistingfile
echo "The end"
```

### `openssl`

If you want to find the tools for generated certificate, or secrets randomly, you can reach out `openssl` which easier to lend you a hand. Explore more at [OpenSSL](https://openssl-library.org/)

To easier installation, you can use with package manager of Linux like `apt` or `yum`

```bash
# For Debian / Ubuntu
sudo apt update && sudo apt install openssl -y

# For RHEL / CentOS
sudo yum install openssl
```

Explore more about Cheatsheet of `openssl` at

- [Linuxize - OpenSSL Cheatsheet](https://linuxize.com/cheatsheet/openssl/)
- [Gist - OpenSSL Cheatsheet](https://gist.github.com/davewongillies/7050080)

With me, I usually use this command for

**Generate random string**

```bash
# Generate HEX string (token) with 32 bytes
openssl rand -hex 32

# Generate BASE64 string (token) with 32 bytes
openssl rand -base64 32
```

**Generate certificates and sign them**

```bash
# Gen key with RSA Algo, or DSA with specific bits
openssl genrsa -out ca.key 2048

# Gen crt with key created above
openssl req -x509 -new -nodes -key ca.key -sha256 -days 3650 -out ca.crt \
-subj "/CN=Local-Testing-CA"

# Signed them with certificate
openssl x509 -in ca.crt -signkey ca.key -x509toreq -out ca.csr -sha256 -days 3650
```

**Show full certificate detail**

```bash
openssl x509 -in cert.crt -noout -text
```

### `rm`

To remove specific file, or folder without ask, you can use `rm -rf`, but carefully to use this command because it can wide out your entire system, especially `root` or `/` directory

>[!note]
>Space is **not reclaimed** until the process holding the file open closes it.

```bash
rm -rf /path/to/specific/file/or/folder
```

To reclaim some syslog rotated archived, you can use command

```bash
sudo rm -f /var/log/syslog.[0-9]* /var/log/syslog.*.gz
```
### `truncate`

Different with `rm`, `truncate` use to resize the file instead removing it.

>[!note]
>**Immediately reclaims space** on disk without needing to restart the process.

**Use `truncate` to clear active log files** (or shrink files to a specific size) while a service is still running and writing to them.

```bash
sudo truncate -s 0 /var/log/active_app.log
```

To claim again syslog, you can truncate for archived one

```bash
sudo truncate -s 0 /var/log/syslog.1
```
## System Administrator

### `chmod`

Explore more about `chmod` and couples of topics around

- [Redhat - Linux file permissions explained](https://www.redhat.com/en/blog/linux-file-permissions-explained)
- [Redhat - Linux permissions: SUID, SGID, and sticky bit](https://www.redhat.com/sysadmin/suid-sgid-sticky-bit)

```bash
# Grant full permission for file
chmod 777 /path/to/file

# Grant execute for file
chmod +x /path/to/file
```

**File Permission Table**

| Octal Value | Symbolic Notation | Binary | Permissions Granted              |
| ----------- | ----------------- | ------ | -------------------------------- |
| **0**       | `---`             | 000    | None                             |
| **1**       | `--x`             | 001    | Execute only                     |
| **2**       | `-w-`             | 010    | Write only                       |
| **3**       | `-wx`             | 011    | Write and Execute (2+1)          |
| **4**       | `r--`             | 100    | Read only                        |
| **5**       | `r-x`             | 101    | Read and Execute (4+1)           |
| **6**       | `rw-`             | 110    | Read and Write (4+2)             |
| **7**       | `rwx`             | 111    | Read, Write, and Execute (4+2+1) |

**Linux Permission Table**

| Special Permission      | Octal Value | Symbol                           | Short Explanation                                                                                                                                                                                                                    |
| ----------------------- | ----------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **SUID** (Set-User-ID)  | `4000`      | **s** or **S** (in user field)   | **File:** Allows the program to be executed with the permissions of the **file owner** (e.g., running `passwd` as the `root` owner). **Directory:** No effect.                                                                       |
| **SGID** (Set-Group-ID) | `2000`      | **s** or **S** (in group field)  | **File:** Allows the program to be executed with the permissions of the **file's group**. **Directory:** All new files and subdirectories created within it **inherit the directory's group ownership** for easy collaboration.      |
| **Sticky Bit**          | `1000`      | **t** or **T** (in others field) | **File:** No effect. **Directory:** Restricts file deletion; only the **owner** of a file (or the directory owner/root) can delete or rename it, even if others have write permission to the directory (e.g., the `/tmp` directory). |
### `fdisk`

Documentation: [What is FDISK and how does it work?](https://www.techtarget.com/whatis/definition/FDISK)

Use `fdisk` when you want to hangout with your hard disk drive, like integrate multiple way for formatting or partitioning a [hard disk drive](https://www.techtarget.com/searchstorage/definition/hard-disk-drive), or to delete different portions of it. FDISK is an external utility. It is most commonly used to prepare and [partition](https://www.techtarget.com/searchstorage/definition/partition) a hard drive

```bash
# to view details of available disk partitions.
sudo fdisk -l
# to view the partitions on a specific disk.
sudo fdisk -l /dev/sda
# to create a hard disk partition.
sudo fdisk /dev/sda
# to view the partition size.
sudo fdisk -s /dev/sda
```

And when you want to hit to interaction mode you can try with

```bash
sudo fdisk /dev/sda
```

And when you hit keyboard with `m`, you can see the helper

```bash
Command (m for help): m

Help:

  GPT
   M   enter protective/hybrid MBR

  Generic
   d   delete a partition
   F   list free unpartitioned space
   l   list known partition types
   n   add a new partition
   p   print the partition table
   t   change a partition type
   v   verify the partition table
   i   print information about a partition

  Misc
   m   print this menu
   x   extra functionality (experts only)

  Script
   I   load disk layout from sfdisk script file
   O   dump disk layout to sfdisk script file

  Save & Exit
   w   write table to disk and exit
   q   quit without saving changes

  Create a new label
   g   create a new empty GPT partition table
   G   create a new empty SGI (IRIX) partition table
   o   create a new empty DOS partition table
   s   create a new empty Sun partition table

```

### `iostat`

You can use `iostat` for listing and monitoring your input and output of your disk, by this action you can doube-check state and bottleneck inside

Disk I/O Monitoring - This displays disk I/O statistics every 5 seconds, including utilization, queue length, and wait time

```bash
iostat -xz 5
```

### `journalctl`

Documentation:

- [DigitalOcean - How To Use Journalctl to View and Manipulate Systemd Logs](https://www.digitalocean.com/community/tutorials/how-to-use-journalctl-to-view-and-manipulate-systemd-logs)

**Capture and logged full events of service**

```bash
journalctl -u service-name.service
```

**To see only log messages for the current boot**

```bash
journalctl -u service-name.service -b
```

**Find your boots in list**

```bash
journalctl --list-boots
```

**See the error log with command**

```bash
journalctl -p err -b 
```

>[!info]
>You can exchange -p option with pram
>- 0: emerg
>- 1: alert
>- 2: crit
>- 3: err
>- 4: warning
>- 5: notice
>- 6: info
>- 7: debug

Check the log systemd in catalog and pagination, you can use

```bash
journalctl -xeu service-name.service

--catalog         -x  -- Show explanatory texts with each log line 
--pager-end       -e  -- Jump to the end of the journal in the pager
--unit            -u  -- Show data only from the specified unit
```

Check the only kernel message by command

```bash
journalctl -k # show only kernel
```

Check current usage by `journalctl`

```bash
sudo journalctl --disk-usage 
```

Reclaim space safety with vaccum for `journalctl`

>[!note]
>`--vacuum-*` targets archived journal files without touching the active log stream. Read more at [Unix & Linux - How to clear journalctl](https://unix.stackexchange.com/questions/139513/how-to-clear-journalctl)

```bash
# By size (100M, 1G)
sudo journalctl --vacuum-size=100M

# By Age (7d, 2weeks, 1month)
sudo journalctl --vacuum-time=7d

# By file count
sudo journalctl --vacuum-files=5

# Rotate first if active logs are huge
sudo journalctl --rotate && sudo journalctl --vacuum-time=1s
```

You can also set this up to `/etc/systemd/journald.conf` under `[Journal]`:

```bash
# /etc/systemd/journald.conf
[Journal]
SystemMaxUse=500M
SystemKeepFree=1G
SystemMaxFileSize=100M
MaxRetentionSec=1month

# Restart for apply it
sudo systemctl restart systemd-journald
```
### `lsblk`

If you want to take the look with your storage device like HDD or SSD, you can use `lsblk` to see what format of those devices

```bash
# View information about your disk
lsblk -o NAME,HCTL,SIZE,MOUNTPOINT

# View output info about filesystems
lsblk -f
```

|                 |                         |                                                        |                                             |
| --------------- | ----------------------- | ------------------------------------------------------ | ------------------------------------------- |
| **File System** | **Supported File Size** | **Compatibility**                                      | **Ideal Usage**                             |
| **FAT32**       | up to 4 GB              | Windows, Mac, Linux                                    | For maximum compatibility                   |
| **NTFS**        | 16 EiB – 1 KB           | Windows, Mac (read-only), most Linux distributions     | For internal drives and Windows system file |
| **Ext4**        | 16 GiB – 16 TiB         | Windows, Mac, Linux (requires extra drivers to access) | For files larger than 4 GB                  |
### `lsof`

**lsof** is a command for `LiSting Open Files`. Find and explore more at [documentation](https://lsof.readthedocs.io/en/latest/)

To check network connection, you can use

```bash
lsof -i -P -n
```

Find files open to a process with known PID, e.g: 1234, you can use

```bash
lsof -p 1234
```

### `mkfs`

You can use `mkfs` command to formatting your device. Read more at [How to Use the mkfs Command on Linux](https://www.howtogeek.com/443342/how-to-use-the-mkfs-command-on-linux/)

```bash
mkfs [options] [-t type fs-options] device [size]
```

### `modprobe`

>[!info]
>The [kernel](https://phoenixnap.com/glossary/what-is-a-kernel) uses **`modprobe`** to request modules. The **`modprobe`** command searches through the standard installed module directories to find the necessary drivers.

Documentation:

- [PhoenixNAP - How To Use The Modprobe Command In Linux](https://phoenixnap.com/kb/modprobe-command)
- [ModProbe - Linux man page](https://linux.die.net/man/8/modprobe)
- [Cyberciti.biz - Howto display list of modules or device drivers in the Linux Kernel](https://www.cyberciti.biz/faq/howto-display-list-of-modules-or-device-drivers-in-the-linux-kernel/)

To add module to kernel in linux via command

```bash
# Default add module
sudo modprobe <module-name> # e.g: iscsi_tcp

# Add multiple module
sudo modprobe -all <first module name> <second module name>

# Confirm module or add for first time with --first-time opt
sudo modprobe <module name> --first-time
```

To remove module from kernel via command

```bash
# Remove module
sudo modprobe -r <module-name> # e.g: iscs_tcp

# Double-check already remove or first time remove
sudo modprobe -r <module-name> --first-time
```

To check and find module add into kernel, you can handle with couple of commands

```bash
# Check via lsmod
lsmod | grep -e "<module-name>"

# Check via find command
find /lib/modules/$(uname -r) -type f -name '*.ko*' | grep -e "<module-name>"

# Combine awk and modinfo command (easily output)
# Source: https://stackoverflow.com/questions/23645595/how-to-find-linux-module-path
awk '{ print $1 }' /proc/modules | xargs modinfo -n | sort | grep -e "<module_name>"
```

### `ps`

You can use `ps` command to check process inside your machine to identify CPU spike or memory leak or moreover

Find CPU-Intensive Processes - This lists the top 10 processes by CPU usage, showing the percentage, process ID, user, and command.

```bash
ps -eo pcpu,pid,user,args | sort -r | head -10
```

Find Memory Leaks - This updates every 5 seconds to show the top memory-consuming processes, helping you identify memory leaks

```bash
watch -n 5 "ps -eo pid,ppid,cmd,%mem,%cpu --sort=-%mem | head"
```

Check Running Processes - This lists the top 10 processes sorted by CPU usage, helping you quickly identify resource-intensive processes.

```bash
ps aux --sort=-%cpu | head -10
```

### `kill`

To kill process you can use `kill` command to execute this action, you can refer below table to decide which signal should be use to kill the process. Default, **SIGTERM / 15**

| Signal (Num) | Name / Flag         | What It Does                                    |
| ------------ | ------------------- | ----------------------------------------------- |
| `1`          | `SIGHUP` (`-HUP`)   | Reload config without restarting (most daemons) |
| `2`          | `SIGINT` (`-INT`)   | Interrupt (like `Ctrl+C`)                       |
| `3`          | `SIGQUIT` (`-QUIT`) | Quit + core dump (useful for JVM thread dumps)  |
| `9`          | `SIGKILL` (`-9`)    | Force-kill immediately; uncaught, skips cleanup |
| `10`         | `SIGUSR1` (`-USR1`) | App-defined signal 1                            |
| `12`         | `SIGUSR2` (`-USR2`) | App-defined signal 2                            |
| `15`         | `SIGTERM` (`-TERM`) | Graceful stop (default); lets process clean up  |
| `18`         | `SIGCONT` (`-CONT`) | Resume a suspended process                      |
| `19`         | `SIGSTOP` (`-STOP`) | Suspend process; uncaught                       |
| `20`         | `SIGTSTP` (`-TSTP`) |                                                 |

```bash
# Common default is graceful stop
sudo kill <pid>

# Force kill
sudo kill -9 <pid>
```
### `hostnamectl`

When you think about change your current `hostname` for present your machine in network, ssh connection, you can use `hostnamectl` for hand-on it. Explore more at

- [PhoenixNAP - How to Change Hostname on Ubuntu](https://phoenixnap.com/kb/ubuntu-20-04-change-hostname)
- [RedHat - Configuring Host Names Using hostnamectl](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/7/html/networking_guide/sec_configuring_host_names_using_hostnamectl)
- [GeeksforGeek - hostnamectl command in Linux with Examples](https://www.geeksforgeeks.org/linux-unix/hostnamectl-command-in-linux-with-examples/)

First of all, you can check your `hostname` information by 

```bash
# Simple
hostnamectl
# Complete command
hostnamectl status
```

Next, you can exchange your `hostname` for couple of types with option `set-hostname` (NOTE: required `root` permission), including 

```bash
# transient - Assigned by mDNS server or DHCP server during run time
hostnamectl set-hostname new-name --transient

# static - used to initialize the kernel hostname during boot time
hostnamectl set-hostname new-name --static

# pretty - the hostname presented to the user, not to other computers on a network
hostnamectl set-hostname new-name --pretty

# combine three types, transient, static and pretty
hostnamectl set-hostname new-name
```

### `systemctl`

Documentations and articles

- [Redhat - Systemd cheat sheet](https://access.redhat.com/node/1199213/40/0/13122931)
- [Medium - Stop Using systemctl Blindly: Master Advanced Service Management Techniques!](https://medium.com/@howtouselinux/stop-using-systemctl-blindly-master-advanced-service-management-techniques-83dfd0e9c0ab)

Use `systemctl` command to check available service inside your host with state running

```bash
sudo systemctl list-units --type=service --state=running
```

Use one of option Disable/Enable/Restart/Stop/Start with service inside host for changing state

```bash
sudo systemctl disable/enable/restart/stop/start <name_of_service>
```

Check configure or state of service with `systemctl` command

```bash
sudo systemctl show/status <name_of_services>
```

To reload systemd manager configuration

```bash
sudo systemctl daemon-reload
```

### `vmstat`

If you want to see more information about your virtual memory statistics, you can use `vmstat` instead of `free` command. `vmstat` will let you know about about processes, memory, paging, block IO, traps, disks and cpu activity.

```bash
# view in short and basic form
vmstat

# view more specific form, for show counter staistic in Megabyte output
vmstat -s -sM
```

To see fully manual page, you can use `man` command or double-check at `cheat.sh` site

```bash
man vmstat
curl cheat.sh/vmstat
```
### `free`

The simple version of `vmstat`, you can use `free` which show directly the useful information to let you monitor your memory, especially distinguish and figure out the OOM event with high buffer/cache mem or something interesting. Check more at [[Awesome Linux Troubleshoot#Linux Memory|Linux Memory]]

```bash
# view your memory in output humanize
free -h

# minitor with a loop instead of watch,e.g: reload every 2s
free -h -s 2
```
### `crontab`

If you work in longtime with Linux, `crontab` is becoming the friend of yah, with let you schedule your command or script base on the linux scheduler as `cronjob`

You need to ensure to understand crontab format

```bash
# crontab format
* * * * *  command_to_execute
- - - - -
| | | | |
| | | | +- day of week (0 - 7) (where sunday is 0 and 7)
| | | +--- month (1 - 12)
| | +----- day (1 - 31)
| +------- hour (0 - 23)
+--------- minute (0 - 59)
```

Now you can use couple of command to edit/add/remove the crontab

```bash
# for editing
crontab -e # use default editor
EDITOR=nano crontab -e # use nano for instead if vim set up

# for listing
crontab -l

# for remove all cronjob
crontab -r

# replace current crontab by another file
crontab path/to/file
```

### `chattr` & `lsattr`

There are some advanced option for your to configure your file, but it doesn't use popular but it one of powerful technique let you control your file `mutable` ability for all user, even if `root`. Read more at [GeekforGeeks - chattr and lsattr commands in Linux with examples](https://www.geeksforgeeks.org/linux-unix/chattr-command-in-linux-with-examples/)

To view the attribute of your file, you can use `lsattr` command

```bash
# basic command for file
lsattr /path/to/your/file

# if you want to recursive
lsattr -R /path/to/directory

# or specific directory
lsattr -d /path/to/directory
```

For understanding the output, you can check table below

| Attribute               | Symbolic Character | Full Name / Short Explanation                                                                                                |
| ----------------------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Append-Only**         | `a`                | File can only be opened in **append mode**; existing data cannot be overwritten or truncated.                                |
| **Compressed**          | `c`                | The file is automatically **compressed** by the kernel (filesystem-specific).                                                |
| **No Dump**             | `d`                | The file is excluded during a file system **dump** (backup).                                                                 |
| **Extent Format**       | `e`                | The file is using **extents** for block mapping, a feature of the ext4 filesystem for improved performance with large files. |
| **Immutable**           | `i`                | The file is **immutable**; it cannot be modified, deleted, renamed, or linked to, even by the root user.                     |
| **Data Journaling**     | `j`                | All data is written to the **journal** before being written to the file (filesystem-specific, like ext3/ext4).               |
| **Synchronous Updates** | `s`                | Changes to the file are written to the disk **synchronously** (immediately), bypassing the write cache.                      |
| **No Tail-Merging**     | `t`                | Prevents the use of **tail-merging**, a space-saving optimization that combines small file tails into a single block.        |
| **Undeletable**         | `u`                | When the file is deleted, its contents are **saved** by the kernel, allowing for potential undeletion.                       |
To change the attribute, you can use `chattr` command. As usual, for secure or protect your file and directory, the attribute `i` immutable always be considered

```bash
# To add immutable to your file or directory
chattr +i /path/to/file # specific
chattr -R +i /path/to/directoy # recursive for directory

# To remove immutable to your file and directory
chattr -i /path/to/file # specific
chattr -R -i /path/to/directory # recursive for directory
```

### `chown` & `chgrp`

Another critical attribute for changing file permissions is **ownership**, which allows you to set which **user** or **group** a file belongs to. This is particularly helpful when working in environments with multiple users.

>[!info]
>The **`chown`** command is the more comprehensive command, as it can change both the **user owner** and the **group owner** of a file (or just the user owner). However, the **`chgrp`** command is built specifically to change *only* the **group owner**. You can use either command depending on whether you need to change both or just the group.

```bash
# change user owner of specific file/directory
chown <user> /path/to/file/or/directory

# change user/group owner of specific file/directory
chown <user>:<group> /path/to/file/or/directory

# change user owner but recursive files in directory
chown -R <user> /path/to/directory
```

If you want to use `chgrp` only, you can use

```bash
# change group owner
chown <group> /path/to/file/or/directory

# change group owner but recursive
chown -R <group> /path/to/directory
```

### `lspci`

If you encounter trouble with your PCI, hardware connector, you can use `lspci` to list the information and view what `pci` error define for what component

```bash
# View basic
lspci

# specific the device
lspci -s [[[[<domain>]:]<bus>]:][<slot>][.[<func>]]	# Show only devices in selected slots

# see the verbose version
lspci --vv -s [[[[<domain>]:]<bus>]:][<slot>][.[<func>]]	# Show only devices in selected slots
```

### `sysctl`

By default, Linux will setup couple of kernel param and in some case you need to modify to prevent error appearance. Explore more about `sysctl` command at [[Awesome Linux Troubleshoot#Control Kernel Parameter|Control Kernel Parameter with `sysctl`]]

To see the default kernel param, you can double-check with command

```bash
# To view all
sudo sysctl --all
# To have couple of filters
sudo sysctl --all | grep -e "net" # for network
sudo sysctl --all | grep -e "fs" # for filesystem
# To specific value
sudo sysctl fs.inotify.max_user_watches
```

To modify the value, you can use `system` with specific param

```bash
# Specific with different number compare with default (temporary)
sudo sysctl -w fs.inotify.max_user_watches=524288
```

To reload the sysctl configuration file from `/etc/sysctl.conf` and `/etc/sysctl.d/` files

```bash
sudo sysctl -p
# To specific file
sudo sysctl -p /path/to/custom
# Load all file
sudo sysctl -f
```

>[!info]
>The system loads settings from the following configuration files: `/run/sysctl.d/*.conf`, `/etc/sysctl.d/*.conf`, `/usr/local/lib/sysctl.d/*.conf`, `/usr/lib/sysctl.d/*.conf`, `/lib/sysctl.d/*.conf`, and `/etc/sysctl.conf`.

## Networking

### `netstat`

Cheatsheet: [Link](http://cheat.sh/netstat)

If you want to use another tool for networking check about open/listening/establish service, you can you `netstat`

The common command for listening service with process_id and don't show specific host

```bash
netstat -lnvp
```

View routing table

```bash
netstat -r
```

To view which users/processes are listening to which ports

```bash
netstat -lnptu # or sudo for more detail
```

List listening TCP and UDP ports (+ user and process if you're root)

```bash
netstat -lepunt
```

Find the correspond listening port with which service/user

```bash
netstat -pln | grep <port> | awk '{print $NF}'
```

To statistic

```bash
# statistic for both udp and tcp
netstat -s

# statistic for tcp
netstat -st

# statistic for udp
netstat -su
```

View network interface

```bash
# basic
netstat -i

# extend info
netstat -ie # same as ifconfig
```
### `ss`

If you familiar with `netstat` which usually not install from starting with almost Linux Distro, but instead of this one, you can try to use `ss` which integrate into default tool to debug networking

To show listening port in your host, you can use

```bash
# command will show progress with port openning (listening)
ss -tupl
```

To show establish process, you can use

```bash
# If you don't wanna show service,e.g: https, http, smb, ...
ss -tunp

# Show service
ss -tup
```

When you want to add filter socket port number, you can use

```bash
# Use Port Number
ss -at '( dport = :22 or sport = :22 )'

# Use Service
ss -at '( dport = :ssh or sport = :ssh )'
```

>[!info]
>If you are not found `ss` command, you can read file `/etc/services` for alternative which show us port and service mapping

### `dig`

When you have demand to find information about IP Address and other DNS record, you can use `dig` command

```bash
# find the IPv4 of example dns
dig +short A example.com

# specific dns server for searching
dig @8.8.8.8 +short A example.com

# see more information with verbose output
dig +noall +answer +comment example.com
```

>[!info]
>There are a lot of **DNS records** you can find with the **`dig`** (Domain Information Groper) command:
>- **A (Address) Record**: Maps a domain name to an **IPv4 address**. This is the most common record for finding a website's IP.
>- **AAAA (Quad-A) Record**: Maps a domain name to an **IPv6 address**.
>- **CNAME (Canonical Name) Record**: Used to create an **alias** from one domain name to another (e.g., `www.example.com` is an alias for `example.com`).
>- **MX (Mail Exchange) Record**: Specifies the **mail servers** responsible for accepting email on behalf of a domain name.
### `nc`

**To check port open or not (Inbound)**, you can use `nc` with some options to retrieve information. Explore more at:

- [StackOverFlow - Testing UDP port connectivity](https://serverfault.com/questions/416205/testing-udp-port-connectivity)
- [StackOverFlow - Test if remote TCP port is open from a shell script](https://stackoverflow.com/questions/4922943/test-if-remote-tcp-port-is-open-from-a-shell-script)

```bash
# Check port TCP open or not after 5s timeout
nc -z -v -w5 <host> <port>
# Check list port tcp from X to Y open or not after 5s timeout
nc -z -v -w5 <host> <portX>-<portY>
# Check port UDP or not
nc -z -u -v <host> <port>
```

**How about port open but outbound**, you can reuse `nc` for testing via remote host called [portquiz.net](http://portquiz.net/)

```bash
 nc -v portquiz.net <port-outbound-test>
```

>[!note]
>You can also take another tools for check the outbound connection with `curl`, `wget` or `telnet` to `portquiz.net`
>```bash
>curl portquiz.net:<port-outbound> 
>wget -qO- portquiz.net:<port-outbound> 
>```
### `ufw`

Documentations and articles

- [DigitalOcean - How to Set Up a Firewall with UFW on Ubuntu](https://www.digitalocean.com/community/tutorials/how-to-set-up-a-firewall-with-ufw-on-ubuntu)

### `iptables`

Learn more about `iptables` commands from links down below

- [Github - iptables cheatsheet](https://gist.github.com/davydany/0ad377f6de3c70056d2bd0f1549e1017)
- [Prompt generate Iptables](https://bashsenpai.com/resources/cheatsheets/iptables)
- [Hacktricks - Suricata & Iptables cheatsheet](https://book.hacktricks.xyz/generic-methodologies-and-resources/basic-forensic-methodology/pcap-inspection/suricata-and-iptables-cheatsheet)
- [How to list all iptables rules with line numbers on Linux](https://www.cyberciti.biz/faq/how-to-list-all-iptables-rules-in-linux/)
- [How can I remove specific rules from iptables?](https://stackoverflow.com/questions/10197405/how-can-i-remove-specific-rules-from-iptables)
- [DigitalOcean - How To Forward Ports through a Linux Gateway with Iptables](https://www.digitalocean.com/community/tutorials/how-to-forward-ports-through-a-linux-gateway-with-iptables)

Allow only traffic from external IP to host via port

```bash
sudo iptables -A INPUT -s <source> -p <tcp/udp> --dport <destination-port> -j ACCEPT
```

Block all traffic to specify port in host

```bash
sudo iptables -A INPUT -p <tcp/udp> --dport <destination-port> -j DROP
```

List all rule and table rule

```bash
# List all rules
sudo iptables -S

# list all tables rules
sudo iptables -L -v -n | more

# list all rules for INPUT tables
sudo iptables -L INPUT -v -n
```

Delete rule in iptables

```bash
# Basic command to delete
sudo iptables -F

# To specify you want
# Find your rule base on number
iptables -L INPUT --line-numbers
# Remove that base on number of line
iptables -D INPUT <specific-line-number>

# IYKYN, use `-D` flag for same command `-A` to remove that rule
```

# External Commands

## `keytool` (Java)

Explore more about `keytool` through [Common Java Keytool Commands](https://knowledge.digicert.com/de/de/quovadis/ssl-certificates/ssl-general-topics/common-java-keytool-commands)

To view and check information which store inside keystroke, which generate from `keytool` - key generator integrate into Java

```bash
keytool -list -v -keystore /path/to/your/keystore-file.keystore -alias your-key-alias -storepass your-keystore-password -keypass your-key-password
```

## `openvpn`

To generate a completely Client CA for connecting to OpenVPN Server, you can use command

```bash
# Instruction
./etc/openvpn/server/easy-rsa/easyrsa build-client-full <file_name_base> [ cmd-opts ]

# Example
./etc/openvpn/server/easy-rsa/easyrsa build-client-full xeusnguyen nopass
```

If you want to deal with other easier solution, you can take a look into some contribute versions as script to help you do that work, e.g:

- [openvpn-install.sh](https://github.com/Nyr/openvpn-install/blob/master/openvpn-install.sh): Setting up `openvpn` for your host (Author: [Nyr](https://github.com/Nyr)) 🌟 *(Recommended)* 
- [openvpn-install](https://github.com/angristan/openvpn-install): Setting up `openvpn` for your host (Author: [angristan](https://github.com/angristan))

```bash
bash openvpn-install.sh
```

For situation, you have subscription and aware to use OpenVPN with WedAdmin UI, I truly recommend you to read these documentations from official and also absorb more knowledge from scratch for OpenVPN Setup

- [OpenVPN - Tutorial: Adding Users to Access Server](https://openvpn.net/as-docs/tutorials/tutorial--adding-users.html#tutorial--adding-users-to-access-server)
- [DigitalOcean - How to set up and configure an OpenVPN Server on Ubuntu](https://www.digitalocean.com/community/tutorials/how-to-set-up-and-configure-an-openvpn-server-on-ubuntu-20-04)

For client side, you can choose multiple options for connecting OpenVPN Server with each OS

- OpenVPN Client Application: MacOS, Windows, Android, ...
- OpenVPN Client CLI: Linux Only

If you are using Ubuntu Gnome Distribution, you can use command below to install `openvpn` client application via `network-manager`. Read more at [OpenVPN NetworkManager setup guide](https://www.ivpn.net/setup/linux-netman/)

```bash
sudo apt install -y openvpn \
	network-manager-openvpn network-manager-openvpn-gnome
```

After install, you can use `network-manager` to import the ovpn profile and easier to use them via the utilities box of Ubuntu at homepage

>[!note]
>If you want to only use that VPN network for private connection only (via Private network), you can turn on the options network plan for changing your public IP Address

![[Pasted image 20260223105008.png]]

For situation, you want to use CLI Only, it requires you install `openvpn3-client` with command below. Read more these documentations and configuration for more information

- [OpenVPN - OpenVPN 3 Linux Client](https://openvpn.net/community-docs/openvpn-client-for-linux.html)
- [OpenVPN - OpenVPN 3 Linux](https://community.openvpn.net/Pages/OpenVPN3Linux?_gl=1*lkngse*_gcl_au*OTc0ODQ1MjQ2LjE3NzE4MTU4ODE.*_ga*MTE5OTk1MDU2OC4xNzcxODE1ODgx*_ga_SPGM8Y8Y79*czE3NzE4MTU4ODAkbzEkZzEkdDE3NzE4MTU5MDMkajM3JGwwJGgw*_fplc*QTk3JTJCb0pNMUpjY3A0azNBSG9KOEdvZkRYMGlreGVaRHB3bEM2TE50REE2OVhQRXh3bzdDbzhuRmpuYXlxbmlOMGRtWDNQQ3kxb25XaDJndDdHbE5VVk5HMiUyQlQlMkJ1VFYzTlh2SzdrNUFuMXJYdWRJTXBlWERra0ZGOVM2WHJnJTNEJTNE*_ga_E45Z33NTV7*czE3NzE4MTU4OTgkbzEkZzEkdDE3NzE4MTU5MDMkajU1JGwwJGg0NDA3OTkxMTU.)
- [OpenVPN - Tutorial: Learn to Install and Control the OpenVPN 3 Client](https://openvpn.net/cloud-docs/tutorials/configuration-tutorials/connectors/operating-systems/linux/tutorial--learn-to-install-and-control-the-openvpn-3-client.html)

```bash
sudo mkdir -p /etc/apt/keyrings && curl -fsSL https://packages.openvpn.net/packages-repo.gpg | sudo tee /etc/apt/keyrings/openvpn.asc
DISTRO=$(lsb_release -c -s)
echo "deb [signed-by=/etc/apt/keyrings/openvpn.asc] https://packages.openvpn.net/openvpn3/debian $DISTRO main" | sudo tee /etc/apt/sources.list.d/openvpn-packages.list
sudo apt update
sudo apt install -y openvpn3-client
```

To import config, you can use command `config-import` to import new ovpn profile and you can use them as **persistently via service of systemd**, or **run it manually** by several commands below

>[!info]
>If you don't set any `name` for your profile, it will set the config-path of your `ovpn` file.

```bash
# Import the profile
openvpn3 config-import --config /path/to/vpn/config --name config-name

# List of profile
openvpn3 configs-list

# Now start the session with command
openvpn3 session-start --dco true --background --persist-tun --config config-name

# Check the status of sessions
openvpn3 sessions-list

# End the specific session
# session-manage can do clean, restart, resume, pause with config
# End the session with specific config-name
openvpn3 session-manage --disconnect --config config-name
# Or you can end endsession with path via sessions-list
openvpn3 session-manage --disconnect --path /path/session
```

If you encounter the error when setup with profile not support compression, you can use command below to change the compression mode. Read more at [OpenVPN versus Compression](https://community.openvpn.net/Pages/Compression)

![[Pasted image 20260223135955.png]]
With this change, you can use `openvpn3` to setup the compression mode

```bash
openvpn3 config-manage --config config-name --allow-compression asym

# Show the configuration
openvpn3 config-manage --config config-name --show
```

Same as the `network-manager`, if you don't want change your public IP address for ingress/egress, you can use command or manually add config into profile as split tunnel to change what following concept you want. Read more at

- [OpenVPN - Ignoring redirect-gateway](https://community.openvpn.net/Pages/IgnoreRedirectGateway#ignoring-redirect-gateway)
- [StackOverFlow - How to disable routing all network traffic through OpenVPN?](https://askubuntu.com/questions/945978/how-to-disable-routing-all-network-traffic-through-openvpn)
- [Starfront - Guide to OpenVPN Split Tunneling](https://support.starfront.space/knowledge-base/article/guide-to-openvpn-split-tunneling)

For my situation, I choose to add `route-nopull` into client profile for split this tunnel and only use them for private only. You can following step below

1. Edit your `.ovpn` profile (NOTE: remember copy another version for backup)
2. Add `route-nopull` at the end of client file before the certificate part
3. Import profile into `openvpn3` and start them for normal. Now are already split the tunnel as you want
## `pritunl`

![[thumbnail-pritunl-client.png]]

With **Pritunl**, you will have great platforms for creating and managing VPN connection supported both OpenVPN and Wireguard Protocols. Because Pritunl creates the standard configuration profile, so that why it's require you to install Client version. Find more download options at [Pritunl Client Installation](https://client.pritunl.com/#install)

```bash
sudo tee /etc/apt/sources.list.d/pritunl.list << EOF
deb https://repo.pritunl.com/stable/apt noble main
EOF

sudo apt --assume-yes install gnupg
gpg --keyserver hkp://keyserver.ubuntu.com --recv-keys 7568D9BB55FF9E5287D586017AE645C0CF8E292A
gpg --armor --export 7568D9BB55FF9E5287D586017AE645C0CF8E292A | sudo tee /etc/apt/trusted.gpg.d/pritunl.asc
sudo apt update
sudo apt install pritunl-client-electron -y
```

Now you can double-check the UI version of Pritunl Client or command line if you use the server version with only terminal

```bash
pritunl-client version
```

To add the profile pritunl to the client, you can copy temporary link in Pritunl Server, and add it into client

```bash
pritunl-client add pritunl://url/profile
```

After that you can see the profile added via `list` command and you can grab the ID for start session for VPN Connection with supported mode `ovpn` or `wg`

>[!info]
>Remember install client of `ovpn` and `wg` to support them via `pritunl-client` command
>```bash
># Install openvpn
>sudo apt install openvpn -y
>
># Install wireguard
>sudo apt install wireguard -y
>```

```bash
# List the client
pritunl-client list

# Start the session
# --mode wg (wireguard) or --mode ovpn (openvpn)
pritunl-client start profile-id --mode wg
```

For monitoring the VPN connection, you can get the logs and watch the state of VPN connection via command

```bash
# Get the logs
pritunl-client logs profile-id

# Watch the connection
pritunl-client watch
```

To remove the profile, you can use `remove` command to handle them

```bash
pritunl-client remove profile-id
```
# Terminal Tools

![[meme-awesome.png|center]]

## Benchmark

- [yet-another-bench-script](https://github.com/masonr/yet-another-bench-script): a simple bash script to estimate Linux server performance using fio, iperf3, & Geekbench
## Common

- [bat](https://github.com/sharkdp/bat): A cat(1) clone with wings.
- [bcal](https://github.com/jarun/bcal): 🔢 Bits, bytes and address calculator
- [duf](https://github.com/muesli/duf): Disk Usage/Free Utility - a better 'df' alternative 🌟 **(Recommended)**
- [dust](https://github.com/bootandy/dust) : A more intuitive version of du in rust
- [exa](https://github.com/ogham/exa): A modern replacement for ‘ls’.
- [fd](https://github.com/sharkdp/fd) : A simple, fast and user-friendly alternative to 'find'
- [fzf](https://github.com/junegunn/fzf): 🌸 A command-line fuzzy finder
- [httpie](https://github.com/httpie/cli): modern, user-friendly command-line HTTP client for the API era. JSON support, colors, sessions, downloads, plugins & more
- [ripgrep](https://github.com/BurntSushi/ripgrep) : ripgrep recursively searches directories for a regex pattern while respecting your gitignore
## Developer

- [pre-commit](https://github.com/pre-commit/pre-commit): A framework for managing and maintaining multi-language pre-commit hooks. 🌟 **(Recommended)**
- [pre-commit-hooks](https://github.com/pre-commit/pre-commit-hooks): Some out-of-the-box hooks for pre-commit 🌟 **(Recommended)**
## Monitoring

- [bpytop](https://github.com/aristocratos/bpytop): Linux/OSX/FreeBSD resource monitor 🌟 **(Recommended)**
- [entr](https://github.com/eradman/entr): Run arbitrary commands when files change
## Networking

- [rclone](https://github.com/rclone/rclone): "rsync for cloud storage" - Google Drive, S3, Dropbox, Backblaze B2, One Drive, Swift, Hubic, Wasabi, Google Cloud Storage, Azure Blob, Azure Files, Yandex Files 🌟 **(Recommended)**
- [nethogs](https://github.com/raboof/nethogs): Linux 'net top' tool
- [nload](https://github.com/rolandriegel/nload): Real-time network traffic monitor
- [iftop](https://github.com/soarpenguin/iftop): display bandwidth usage on an interface 🌟 **(Recommended)**
- [mkcert](https://github.com/FiloSottile/mkcert): A simple zero-config tool to make locally trusted development certificates with any names you'd like. 🌟 **(Recommended)**
- [syncthing](https://github.com/syncthing/syncthing): Open Source Continuous File Synchronization
## Shell

- [ohmyzsh](https://github.com/ohmyzsh/ohmyzsh): Framework for managing your zsh configuration 🌟 **(Recommended)**
- [pet](https://github.com/knqyf263/pet): Simple command-line snippet manager
- [tldr](https://github.com/tldr-pages/tldr): 📚 Collaborative cheatsheets for console commands 🌟 **(Recommended)**
- [warp](https://www.warp.dev/): The terminal reimagined with AI and collaborative tools for better productivity
- [thefuck](https://github.com/nvbn/thefuck) : Magnificent app which corrects your previous console command.
## OS

- [auto-unlocker](https://github.com/paolo-projects/auto-unlocker): Unlocker for VMWare macOS
- [darling](https://github.com/darlinghq/darling): Darwin/macOS emulation layer for Linux
## Secrets Management

- [sops](https://getsops.io/) : Simple and flexible tool for managing secrets 🌟 **(Recommended)**
- [trufflehog](https://github.com/trufflesecurity/trufflehog): Find, verify, and analyze leaked credentials.w