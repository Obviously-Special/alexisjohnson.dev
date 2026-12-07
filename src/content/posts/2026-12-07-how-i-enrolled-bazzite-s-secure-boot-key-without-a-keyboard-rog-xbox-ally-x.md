---
title: How I Enrolled Bazzite's Secure Boot Key Without an External Keyboard (ROG Xbox Ally X)
description: Fortnite finally supports (most) Linux distros. Here's how I enrolled Bazzite's Secure Boot key without an external keyboard.
date: 2026-12-07
draft: false
tags:
  - Linux
---

Fortnite finally supports (most) Linux distros. NOT the other way around as some people like to say.

When I got to the MokManager after enabling Secure Boot in my BIOS, I realised that i could not navigate it with my controller. The only button that worked was the volume up button as the 'Enter' key.

![MOKManager open on my Xbox Ally X](/images/posts/MOKManager.jpg)

_MokManager on the Xbox Ally X_

This is where I needed an external keyboard. I didn't own one and I sure as hell was not going to buy one, So here's what I did.

I figured out that i could put Bazzite's key straight into the firmware's own list of trusted keys.



1. With Secure Boot off, boot Bazzite, and copy the key to the boot partition
`sudo cp /etc/pki/akmods/certs/akmods-ublue.der /boot/efi/ublue.der`

2. Then go to BIOS > Advanced(Y) > Security 

3. Under Security, click Expert Key Management > Authorized Signatures (db) > Append > If it asks to load factory defaults, choose **No** > Pick the boot partition's file system > ublue.der > File format: Public Key Certificate > Owner ID: default > Confirm

4. Then set Secure Boot control to **Enabled** 

5. Save and Exit from the BIOS.


Once you boot into Bazzite, Secure Boot should be enabled. You can check by running `mokutil --sb-state `in Konsole.

Hope that helps :)

As usual if you have any questions you can email me at alexis.a.johnson@proton.me
