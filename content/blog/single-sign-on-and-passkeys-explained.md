Single sign-on means that people sign in once and can then open all of a company's applications. A passkey replaces the password with a fingerprint, a face or a screen lock. Together they remove most of the passwords that people forget, reuse and give away by mistake. We build both into GEETH World.

## What happens when you sign in once

Without single sign-on, every application keeps its own list of users and passwords. With it, applications send people to one trusted place to sign in. That place checks who they are and sends them back with a signed proof. The application never sees the password.

This gives a company one door to guard. When somebody leaves, you close one account, not fifteen.

## Why a passkey is hard to steal

A password is a secret that you type into a page, so a convincing fake page can collect it. A passkey works differently. Your device holds a private key that never leaves it, and the website holds only the matching public key. The device signs a challenge to prove that it is yours.

A passkey also belongs to one web address. On a fake page with a slightly different address, there is simply nothing to hand over.

## Which protection for which app?

Not every application needs the same lock. In GEETH World, each app chooses:

| Protection | Good for |
| --- | --- |
| Any sign-in | A company newsletter or a canteen menu |
| Two factors | Everyday work: mail, documents, customer data |
| A hardware security key | Administration, payments and anything that could do lasting harm |

Our own admin console accepts security keys only.

## Codes by text message

One-time codes by text message are better than a password alone, but they are the weakest second step, because phone numbers can be taken over. We offer them, since not everybody has a passkey yet. We suggest an authenticator app or a passkey for anything important.

## Questions to ask before you choose a provider

- Does it use open standards, such as OpenID Connect? Then you can change providers later.
- What happens in all the other apps when a person signs out of one?
- Is every administrator action recorded?
- Can people get back in when they lose a phone, without a weak back door?

[GEETH World](/products/geeth-world) is available today at geeth.world, with SDKs for Node.js and Angular. If you are planning sign-in for several applications, [talk to us](/contact).
