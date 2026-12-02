---
title: Awesome Vagrant
tags:
  - devops
  - provisioning
  - system-architecture
  - usage
description: "Curated links and notes on Vagrant: plugins such as vagrant-libvirt, box templates like bento, cloud images, a standard Vagrantfile, SSH fixes and OVA conversion."
---

![[thumbnail-vagrant-general.png]]

# Repositories

## General

- [vagrant](https://github.com/hashicorp/vagrant): a tool for building and distributing development environments.
- [awesome-vagrant](https://github.com/iJackUA/awesome-vagrant): A curated list of awesome Vagrant resources, plugins, tutorials and other nice things
## Plugins

- [GitHub - Available Vagrant Plugins](https://github.com/hashicorp/vagrant/wiki/Available-Vagrant-Plugins)
- [vagrant-libvirt](https://github.com/vagrant-libvirt/vagrant-libvirt): a [Vagrant](http://www.vagrantup.com/) plugin that adds a [Libvirt](http://libvirt.org/) provider to Vagrant, allowing Vagrant to control and provision machines via Libvirt toolkit.
- [vagrant-vmware-desktop](https://github.com/hashicorp/vagrant-vmware-desktop):  the common codebase for the official providers for VMware desktop products: Fusion, Player, and Workstation. This therefore works on Windows, Mac, and Linux
## Box Templates

- [bento](https://github.com/chef/bento): Packer templates for building minimal Vagrant baseboxes for multiple platforms 🌟 **(Recommended)**
- [vagrant-cloud-images](https://github.com/alchemy-solutions/vagrant-cloud-images): Vagrant Cloud Images by Ansible 🌟 **(Recommended)**
## OS Resources

- [Ubuntu - Ubuntu Cloud Images](https://cloud-images.ubuntu.com/): Ubuntu Cloud Images are the official Ubuntu images that have been customised by Canonical 🌟 **(Recommended)**
- [OpenStack - Obtain Image](https://docs.openstack.org/image-guide/obtain-images.html): The simplest way to obtain a virtual machine image that works with OpenStack is to download one that someone else has already created. 🌟 **(Recommended)**
- [Debian - Debian Official Cloud Images](https://cloud.debian.org/images/cloud/): Find the cloud images provided by the Debian Cloud Team
- [Ubuntu - Run an OVA using VirtualBox](https://ubuntu.com/docs/public-images/public-images-how-to/run-an-ova-using-virtualbox/)
# Documentation & Resources

## General

- [Vagrant - General Documentation](https://developer.hashicorp.com/vagrant/docs)
- [Vagrant - Vagrantfile](https://developer.hashicorp.com/vagrant/docs/vagrantfile)
- [Vagrant - Networking](https://developer.hashicorp.com/vagrant/docs/networking)
- [Vagrant - Creating a Base Box](https://developer.hashicorp.com/vagrant/docs/providers/virtualbox/boxes)
## External

- [Vagrant Cloud](https://portal.cloud.hashicorp.com/vagrant/discover): The repository for downloading the image needed for turn on the machine

# Tips & Configuration

## Standard `Vagrantfile`

```ruby
Vagrant.configure("2") do |config|
  # # Handle multiple machine in one block of Vagrantfile
  # # https://developer.hashicorp.com/vagrant/docs/multi-machine
  config.vm.define "harchidb-primary", primary: true do |config|
    config.vm.box = "ubuntu/focal64"
    config.vm.hostname = "harchidb-primary"
    config.vm.communicator = "ssh"
    # Default enable 2222 for ssh communication (Add id: "ssh" to disable default)
    # https://realguess.net/2015/10/06/overriding-the-default-forwarded-ssh-port-in-vagrant/
    config.vm.network "forwarded_port", guest: 22, host: 6996, protocol: "tcp", id: "ssh", host_ip: "127.0.0.1"
    # Add the bridge network for let two machine can communicate each others
    # With Linux, Private Network will set by default in range: 192.168.56.0/21 (192.168.56.1 - 192.168.63.255)
    # Read more the documentation at: https://www.virtualbox.org/manual/ch06.html#network_hostonly 
    config.vm.network "private_network", ip: "192.168.56.10"
    config.vm.box_check_update = false
    config.ssh.username = ENV["SSH_USER"]
    config.ssh.private_key_path = ENV["SSH_PRIV_KEY_PATH"]
    config.ssh.port = 6996
    config.ssh.guest_port = 22

    # # Disable to generate a key pair inside .vargrant directory, use insecure_private_keys
    # # instead of using private_key
    # config.ssh.insert_key = false

    config.ssh.forward_agent = true

    config.vm.provider "virtualbox" do |config|
      config.name = "harchidb-primary"
      config.memory = 2048
      config.cpus = 2
    end
    # Add one more disk 10GB for master node, if prerequisites
    config.vm.disk :disk, size: "10GB", name: "extra_storage"
  end

  # Initialize the shell command to configuration
  $configScript = <<-'SHELL'
  sudo -i
  sudo apt update && sudo apt install curl git -y
  sudo apt install docker.io docker-compose -y
  sudo usermod -aG docker vagrant
  SHELL

  # Reload profile of current user on machine
  $reloadProfile = <<-'SHELL'
  sudo -i
  shutdown -r now
  SHELL

  # Execution the shell script provide
  config.vm.provision "shell", inline: $configScript

  # Configuration auto trigger reload profile in machine after shell
  config.trigger.after :up, :provision do |trigger|
    trigger.info = "Running a after trigger!"
    trigger.run_remote = { inline: $reloadProfile }
    trigger.ignore = [:destroy, :halt]
  end
end
```

## Vagrant can't authentication `ssh`

If you have problems when `vagrant` can't authentication for `ssh`. You will need concern to add this setting. Read more at: [Vagrant ssh authentication failure](https://stackoverflow.com/questions/22922891/vagrant-ssh-authentication-failure)

```bash title="Vagrantfile"
config.ssh.forward_agent = true
```

## Convert OVA to Vagrant Host

>[!warning] Announcement
>HashiCorp is deprecating and shutting down HCP Vagrant (formerly Vagrant Cloud), with servers shutting down permanently on December 31, 2026. Read detail at [Vagrant - Deprecation of HCP Vagrant](https://developer.hashicorp.com/hcp/docs/vagrant/hcp-vagrant-eol)

Therefore before the due day, you need to figure out the way to back up the image, or at least you can build `vagrant` box from base image, especially Ubuntu.

BTW, I think you can easier reach out to archived `*.box` for both Ubuntu 22.04 (jammy) and Ubuntu 20.04 (focal), or lower from [Ubuntu - Ubuntu Cloud Images](https://cloud-images.ubuntu.com/), with command `vagrant`

```bash
# jammy
vagrant box add --name ubuntu/jammy64-cloud-image https://cloud-images.ubuntu.com/jammy/current/jammy-server-cloudimg-amd64-vagrant.box

# focal (EOL)
vagrant box add --name ubuntu/focal64-cloud-image https://cloud-images.ubuntu.com/focal/current/focal-server-cloudimg-amd64-vagrant.box
```

But anyway, you can try to create for your own `vagrant` box from several ways, but to ensure vagrant can work stable, you need following this instruction [Vagrant - Creating a Base Box](https://developer.hashicorp.com/vagrant/docs/boxes/base). Here is couple of ways, I think that can work for build your image

- Use [packer](https://developer.hashicorp.com/packer/guides/packer-on-cicd/build-image-in-cicd) to build the vagrant box, with plugin [virtualbox](https://developer.hashicorp.com/packer/integrations/hashicorp/virtualbox), ...
- Use [bento](https://github.com/chef/bento) which recommended by Vagrant to build minimal Vagrant base boxes, it also use `packer` inside. Another solution can explore at [Packer - Download Packer Community Projects](https://developer.hashicorp.com/packer/docs/community-tools)
- Use [vagrant-cloud-images](https://github.com/alchemy-solutions/vagrant-cloud-images) with Ansible to build several OS source, e.g Ubuntu, Debian, ...
- Use exactly provider to convert image to vagrant box which supported by vagrant, e.g:  [VirtualBox](https://developer.hashicorp.com/vagrant/docs/providers/virtualbox/boxes), [Hyper-V](https://developer.hashicorp.com/vagrant/docs/providers/hyperv/boxes), [Docker](https://developer.hashicorp.com/vagrant/docs/providers/docker/boxes), or [VMware](https://developer.hashicorp.com/vagrant/docs/providers/vmware/boxes)

In my perspective, I will try go from the root, it means from image, follow and applied configuation of base image with vagrant requirement, and use vagrant package following the provider, e.g: VirtualBox to build [`box` file format](https://developer.hashicorp.com/vagrant/docs/boxes/format). Here resource you can consult

- [Ubuntu - Run an OVA using VirtualBox](https://ubuntu.com/docs/public-images/public-images-how-to/run-an-ova-using-virtualbox/)
- [ova-to-box.md](https://gist.github.com/sengkyaut/706e103b3f7fc5517e8defe70f8fab82)
- [Ubuntu - Create and use a local cloud-init datasource](https://ubuntu.com/docs/public-images/public-images-how-to/use-local-cloud-init-ds/)
- [cloud-init documentation](https://docs.cloud-init.io/en/latest/)
- [Dev.to - Linux’s Cloud Init — Benefits, Quirks, and Drawbacks](https://dev.to/aws-builders/linuxs-cloud-init-benefits-quirks-and-drawbacks-1ld0)
- [cloud-init-collection](https://github.com/gozunga/cloud-init-collection)
- [A guide to some issues working with cloud-init](https://gist.github.com/weshouman/dcfbef62d56e7527ed96de2e2f1b704f)
- [Youtube - Creating a Vagrant Box with VMware Provider: Step-by-Step Guide](https://www.youtube.com/watch?v=Cgb4Y7sMYpk)
- [Blog - How to build a Vagrant base box from a VirtualBox VM](https://relativkreativ.at/articles/how-to-build-a-vagrant-base-box-from-a-virtualbox-vm)
- [Blog - Converting an existing VM to Vagrant](https://www.swissarmyronin.dk/Miscellaneous/ConvertingAnExistingVMToVagrant/)
- [OneUptime - How to Use Cloud Images with KVM on Ubuntu](https://oneuptime.com/blog/post/2026-03-02-use-cloud-images-kvm-ubuntu/view)

I will choose OVA to Box for my strategy to base box image, first you need to grasp any `ova` and download it, for example

```bash
wget https://cloud-images.ubuntu.com/resolute/current/resolute-server-cloudimg-amd64.ova
```

You need install and setup virtualbox to setup the VM and put the cloud-init configuration for Vagrant. Explore and troubleshot VirtualBox at [[Awesome Linux Troubleshoot#VirtualBox Error in Ubuntu]]

If you already run virtualbox, it will provide you bunch of package, and we will use [vboxmanage](https://www.virtualbox.org/manual/ch08.html) to import ova and run vm to testing

```bash
# import ova to virtualbox to create vm
vboxmanage import /path/to/ova/file

# check vm already create
vboxmanage list vms

#"name-of-vm" {vm-uuid}
```

>[!info]
>The VM version you download is cloud-image, pre-installed operating system disk images built by Canonical for public clouds, private clouds, and local virtual machines. Unlike standard installer ISOs, they boot directly into a configured system and use `cloud-init` to apply instance-specific settings on first boot.

Right now your VM is totally empty, and it doesn't configure any user (it has `ubuntu` user but no can't login), so therefore we need to use [`cloud-init`](https://docs.cloud-init.io/en/latest/) to start boot, which kinda work for any distro linux.

```bash
# to use cloud-init, you can install them from package
# ref: https://github.com/canonical/cloud-utils
sudo apt install cloud-image-utils -y
```

Back to the requirement of image vagrant, including

- NIC1 is NAT
- ["vagrant" User](https://developer.hashicorp.com/vagrant/docs/boxes/base#vagrant-user)
- [Root Password: "vagrant"](https://developer.hashicorp.com/vagrant/docs/boxes/base#root-password-vagrant)
- [Password-less Sudo](https://developer.hashicorp.com/vagrant/docs/boxes/base#password-less-sudo)
- [SSH Tweaks](https://developer.hashicorp.com/vagrant/docs/boxes/base#ssh-tweaks)

Now we create `cloud-init` file configuration and try to burn them into iso and evalute inside vm before we starting, package them with vagrant

>[!warning] Attention
>Remember the first line of `cloud-init` should be start with `#cloud-config`, that will signature to define in iso, if you define another sentences, that can break the `cloud-init` and hard to control or validate your build successful, or failure.
>
>`cloud-init` will run only `bootime` first, so carefully if you want to don't make any mistake. If you login into the machine, you can rerun again `cloud-init` for next boot, or you can make it several command when boot by [`bootcmd`](https://docs.cloud-init.io/en/latest/reference/modules.html#bootcmd). If hit anything fail, or just want to test again, I recommend you erase your vm and try import and start again.

```yaml title="cloud-init.yaml"
#cloud-config
users:
- name: vagrant
  plain_text_passwd: vagrant
  ssh_authorized_keys:
   - "ssh-rsa AAAAB3NzaC1yc2EAAAABIwAAAQEA6NF8iallvQVp22WDkTkyrtvp9eWW6A8YVr+kz4TjGYe7gHzIw+niNltGEFHzD8+v1I2YJ6oXevct1YeS0o9HZyN1Q9qgCgzUFtdOKLv6IedplqoPkcmF0aYet2PkEDo3MlTBckFXPITAMzF8dJSIFo9D8HfdOV0IAdx4O7PtixWKn5y2hMNG0zQPyUecp4pzC6kivAIhyfHilFR61RGL+GPXQ2MWZWFYbAGjyiYJnAmCP3NOTd0jMZEnDkbUvxhMmBYSdETk1rRgm+R4LOzFUGaHqHDLKLX+FIPKcF96hrucXzcWyLbIbEgE98OHlnVYCzRdK8jlqm8tehUc9c9WhQ==  vagrant insecure public key"
   - "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIN1YdxBpNlzxDqfJyw/QKow1F+wvG9hXGoqiysfJOn5Y  vagrant insecure public key"
  sudo: "ALL=(ALL) NOPASSWD: ALL"
  lock_passwd: false
  shell: /bin/bash
```

Now use `cloud-localds` to create iso seed with these cloud-init above

```bash
cloud-localds vagrant.iso cloud-init.yaml
```

We will add this `iso` file to `IDE Controller`, explore more at [VirtualBox - VirtualStorage](https://www.virtualbox.org/manual/ch05.html)

```bash
# Check the detail vm
# ref: https://stackoverflow.com/questions/44801397/vboxmanage-list-vm-details-storage
vboxmanage list vms -l

# Add the IDE controller to vm (if not exist, usually ide controller exist)
# ref: https://superuser.com/questions/741734/virtualbox-how-can-i-add-mount-a-iso-image-file-from-command-line
vboxmanage storagectl "<uuid|vmname>" --name IDE --add ide

# Attach the iso to ide
vboxmanage storageattach "<uuid|vmname>" --storagectl IDE --port 0 --device 0 --type dvddrive --medium /path/to/iso

# detech the iso to ide (if needed)
vboxmanage storageattach "<uuid|vmname>" --storagectl IDE --port 0 --device 0 --medium "none"
```

Now run the VM to check one more time again before you package

```bash
# change nic1 of vm to NAT
vboxmanage modifyvm "<uuid|vmname>" --nic1 nat

# add port-forward (opt to ssh) or use GUI
# with NAT, guest usually attach to `10.0.2.15`, ref: https://www.virtualbox.org/manual/topics/networkingdetails.html
vboxmanage modifyvm "<uuid|vmname>" --natpf1 "guestssh,tcp,<HOST>,<HOST-PORT>,<GUEST>,<GUEST-PORT>"
vboxmanage modifyvm "<uuid|vmname>" --natpf1 "guestssh,tcp,127.0.0.1,9669,10.0.2.15,22"

# to delete nat port-forward
VBoxManage modifyvm "<uuid|vmname>" --natpf1 delete "guestssh"

# start the vm
vboxmanage startvm "<uuid|vmname>" --type headless

# login via ssh or GUI with `user:pass`
```

Use `vagrant` to package the image after you check up anything following vagrant requirement

```bash
vagrant package --base "<uuid|vmname>" --output path/output/filename.box
```

Add box with `vagrant` to start used

```bash
vagrant box add --name name-box-adding [--box-version <string>] /path/to/filename.box

# check again
vagrant box list
```

To remove vm if you don't need to use or make mistake and want to remove it

```bash
# ref: https://askubuntu.com/questions/1483819/how-do-i-remove-a-virtualbox-machine-from-virtualbox-manager-so-i-can-reinstall
# ref: https://stackoverflow.com/questions/13769808/how-do-i-delete-a-virtualbox-machine-in-the-guru-meditation-error-state
vboxmanage unregistervm "<uuid|vmname>" --delete

# or remove natively with rm
rm -rf ~/VirtualBox\ VMs/<name-of-machine>
```

