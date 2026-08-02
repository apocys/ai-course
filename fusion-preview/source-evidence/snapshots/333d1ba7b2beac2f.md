# Source evidence snapshot

- Authorized URL: https://c2pa.org/specifications/specifications/2.1/specs/C2PA_Specification.html
- Final URL: https://spec.c2pa.org/specifications/specifications/2.1/specs/C2PA_Specification.html
- Captured at UTC: 2026-08-02T10:02:17Z
- HTTP status: 200
- Content type: text/html
- Retrieved bytes: 745016
- Retrieved SHA-256: f3dd72a3676d9283874b5100372bd0a8f27ec9d376688e43bd91e7ee537d3b0a
- Response truncated: false
- Retrieval error: none
- Extraction error: none

## Bounded extracted text

Content Credentials : C2PA Technical Specification :: C2PA Specifications
C2PA Specifications
Download
Technical Specifications (2.3)
Explainer (2.3)
Guidance for Implementers (2.3)
CDDL and JSON Schemas (2.3)
Technical Specifications (2.2)
Explainer (2.2)
UX Recommendations
Security Considerations
Harms Modelling
C2PA Specifications
Technical Specifications
Content Credentials
Attestations
Informative Documents
Explainer
Guidance for Implementers
User Experience Guidance
C2PA Security Considerations
C2PA Harms Modelling
Guidance for Artificial Intelligence and Machine Learning
C2PA Specifications
2.1
C2PA Specifications
2.4
2.3
2.2
2.1
2.0
1.4
1.3
1.2
1.1
1.0
C2PA Specifications
Technical Specifications
Content Credentials
2.1
2.4
2.3
2.2
2.1
2.0
1.4
1.3
1.2
1.1
1.0
Content Credentials : C2PA Technical Specification
Table of Contents
1. Introduction
1.1. Overview
1.2. Scope
1.3. Technical Overview
2. Glossary
2.1. Introductory terms
2.2. Assets and Content
2.3. Core Aspects of C2PA
2.4. Additional Terms
2.5. Overview
3. Normative References
3.1. Core Formats
3.2. Schemas
3.3. Digital & Electronic Signatures
3.4. Embeddable Formats
3.5. Other
4. Standard Terms
5. Versioning
5.1. Compatibility
5.2. Version History
6. Assertions
6.1. General
6.2. Labels
6.3. Versioning
6.4. Multiple Instances
6.5. Schema Validation
6.6. Assertion Store
6.7. Embedded vs Externally-Stored Data
6.8. Redaction of Assertions
7. Data Boxes
7.1. General
7.2. Schema and Example
8. Unique Identifiers
8.1. Uniquely Identifying C2PA Manifests and Assets
8.2. Versioning Manifests Due to Conflicts
8.3. Identifying Non-C2PA Assets
8.4. URI References
9. Binding to Content
9.1. Overview
9.2. Hard Bindings
9.3. Soft Bindings
10. Claims
10.1. Overview
10.2. Syntax
10.3. Creating a Claim
10.4. Multiple Step Processing
11. Manifests
11.1. Use of JUMBF
11.2. Types of Manifests
11.3. Embedding manifests into various file formats
11.4. External Manifests
11.5. Embedding a Reference to an external Manifest
12. Entity Diagram
13. Cryptography
13.1. Hashing
13.2. Digital Signatures
14. Trust Model
14.1. Overview
14.2. Identity of Signers
14.3. Validation states
14.4. Trust Lists
14.5. X.509 Certificates
15. Validation
15.1. Validation Process
15.2. Returning Validation Results
15.3. Displaying Manifest Information
15.4. Determining the hashing algorithm
15.5. Locating the Active Manifest
15.6. Locating and Validating the Claim
15.7. Validate the Signature
15.8. Validate the Time-Stamp
15.9. Validate the Credential Revocation Information
15.10. Validate the Assertions
15.11. Validate the Ingredients
15.12. Validate the Asset’s Content
16. User Experience
16.1. Approach
16.2. Principles
16.3. Disclosure Levels
16.4. Public Review, Feedback and Evolution
17. Information security
17.1. Threats and Security Considerations
17.2. Harms, Misuse, and Abuse
18. C2PA Standard Assertions
18.1. Introduction
18.2. Regions of Interest
18.3. Metadata About Assertions
18.4. Standard C2PA Assertion Summary
18.5. Data Hash
18.6. BMFF-Based Hash
18.7. General Boxes Hash
18.8. Collection Data Hash
18.9. Soft Binding
18.10. Cloud Data
18.11. Thumbnail
18.12. Actions
18.13. Ingredient
18.14. Metadata
18.15. Asset Reference
18.16. Asset Type
18.17. Depthmap
18.18. Font Information
19. Patent Policy
Appendix A: Embedding manifests
A.1. Supported Formats
A.2. Embedding manifests into non-BMFF-based assets
A.3. Embedding manifests into PDFs
A.4. Embedding manifests into BMFF-based assets
A.5. Embedding manifests into ZIP-based formats
Appendix B: Implementation Details for
c2pa.metadata
B.1. Completely Supported Schemas
B.2. Partially Supported Schemas
Appendix C: Considerations for Deprecation
C.1. Deprecated Constructs
This work is licensed under a
Creative Commons Attribution 4.0 International License
.
THESE MATERIALS ARE PROVIDED “AS IS.” The parties expressly disclaim any warranties (express, implied, or otherwise), including implied warranties of merchantability, non-infringement, fitness for a particular purpose, or title, related to the materials. The entire risk as to implementing or otherwise using the materials is assumed by the implementer and user. IN NO EVENT WILL THE PARTIES BE LIABLE TO ANY OTHER PARTY FOR LOST PROFITS OR ANY FORM OF INDIRECT, SPECIAL, INCIDENTAL, OR CONSEQUENTIAL DAMAGES OF ANY CHARACTER FROM ANY CAUSES OF ACTION OF ANY KIND WITH RESPECT TO THIS DELIVERABLE OR ITS GOVERNING AGREEMENT, WHETHER BASED ON BREACH OF CONTRACT, TORT (INCLUDING NEGLIGENCE), OR OTHERWISE, AND WHETHER OR NOT THE OTHER MEMBER HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
1. Introduction
1.1. Overview
With the increasing velocity of digital content and the increasing availability of powerful creation and editing techniques, establishing the provenance of media is critical to ensure transparency, understanding, and ultimately, trust.
We are witnessing extraordinary challenges to trust in media. As social platforms amplify the reach and influence of certain content via ever more complex and opaque algorithms, mis-attributed and mis-contextualized content spreads quickly. Whether inadvertent misinformation or deliberate deception via disinformation, inauthentic content is on the rise.
Currently, those who wish to include metadata about their work cannot do so in a secure, tamper-evident and standardized way across platforms. Without this information coming from a recognized source, publishers and consumers lack critical context for determining the authenticity of media.
Provenance empowers content creators and editors, regardless of their geographic location or degree of access to technology, to disclose information about how an asset was created, how it was changed and what was changed. Each time an asset is changed, the existing provenance of the asset is preserved, with each new change being added to the provenance. In this way, content with provenance provides indicators of authenticity so that consumers can have awareness of altered content. Such provenance could include what has been changed and the source of those changes. This ability to provide provenance for creators, publishers and consumers is essential to facilitating trust online.
To address this issue at scale for publishers, creators and consumers, the Coalition for Content Provenance and Authenticity (C2PA) has developed this technical specification for providing content provenance and authenticity. It is designed to enable global, opt-in, adoption of digital provenance techniques through the creation of a rich ecosystem of digital provenance enabled applications for a wide range of individuals and organizations while meeting appropriate security requirements.
This specification has been, and continues to be, informed by scenarios, workflows and requirements gathered from industry experts and partner organizations, including the
Project Origin Alliance
and the
Content Authenticity Initiative (CAI)
. It is also possible that regulatory bodies and governmental agencies could utilize this specification to establish standards for digital provenance.
1.2. Scope
This specification describes the technical aspects of the C2PA architecture; a model for storing and accessing cryptographically verifiable information whose trustworthiness can be assessed based on a defined
trust model
. Included in this document is information about how to create and process a C2PA Manifest and its components, including the use of digital signature technology for enabling tamper-evidence as well as establishing trust.
Prior to developing this specification, the C2PA created our
Guiding Principles
that enabled us to remain focused on ensuring that the specification can be used in ways that respect privacy and personal control of data with a critical eye toward potential abuse and misuse. For example, implementers of this specification are strongly encouraged to provide creators and publishers of media assets with the ability to control whether certain provenance data is included.
From the overarching goals section of the guiding principles:
C2PA specifications SHOULD NOT provide value judgments about whether a given set of provenance data is 'good' or 'bad,' merely whether the assertions included within can be validated as associated with the underlying asset, correctly formed, and free from tampering.
It is important that the specification does not negatively impact content accessibility for consumers.
Other documents from the C2PA will address specific implementation considerations such as expected user experiences and details of our threat and harms modelling.
1.3. Technical Overview
The C2PA information comprises a series of statements that cover areas such as asset creation, edit actions, capture device details, bindings to content and many other subjects. These statements, called assertions, make up the provenance of a given asset and represent a series of trust signals that can be used by a human to improve their view of trustworthiness concerning the asset. Assertions are wrapped up with additional information into a digitally signed entity called a claim. This claim is digitally signed by the signer, producing the claim signature.
These assertions, claims, and the claim signature are all bound together into a verifiable unit called a C2PA Manifest (see
Figure 1, “A C2PA Manifest and its constituent parts”
) by a hardware or software component called a claim generator. The set of C2PA Manifests, as stored in the asset’s Content Credential, represent its provenance data.
Figure 1. A C2PA Manifest and its constituent parts
1.3.1. Establishing Trust
The basis of making trust decisions in C2PA, our
trust model
, is the identity of the signer associated with the cryptographic signing key used to sign the claim(s) in the C2PA Manifest Store. The claim signatures of C2PA Manifests, when combined with trusted time-stamps, can undergo the validation process indefinitely to determine if claims were signed while the signing credentials were valid and not revoked.
1.3.2. An Example
A very common scenario will be a user taking a photograph with their C2PA-enabled camera (or phone). In that instance, the camera would create a manifest containing some assertions including information about the camera itself, a thumbnail of the image and some cryptographic hashes that bind the photograph to the manifest. These assertions would then be listed in the Claim, which would be digitally signed and then the entire C2PA Manifest (see
Figure 2, “Example C2PA Manifest of a Photograph”
) would be embedded into the output JPEG. This C2PA Manifest would remain valid indefinitely.
Figure 2. Example C2PA Manifest of a Photograph
A Manifest Consumer, such as a C2PA validator, helps users to establish the trustworthiness of the asset by first validating the digital signature and its associated credential. It also checks each of the assertions for validity and presents the information contained in them, and the signature, to the user in a way that they can then make an informed decision about the trustworthiness of the digital content.
1.3.3. Design Goals
In the creation of the C2PA architecture, it was important to establish some clear goals for the work to ensure that the technology was usable across a wide spectrum of hardware and software implementations worldwide and accessible to all. Those goals can be found in
Table 1, “C2PA Design Goals”
.
Table 1. C2PA Design Goals
Goal
Description
Privacy
Enable users to control the privacy of their information, including consumption data and information recorded in provenance
Responsibility
Ensure consumers can determine the provenance of an asset
Scalability
Enable creation/consumption/validation of media provenance at the same scale as media creation/consumption on the web
Extensibility
Ensure future metadata and credential providers are able to add their information without requiring input or approval from the C2PA
Interoperability
Ensure that differing implementations are able to operate with each other without ambiguity
Whole Workflow Applicability
Maintain the provenance of the asset across multiple tools, from creation through all subsequent modification and publication/distribution
Technology Minimalism
Create only the minimum required novel technology in the specification by relying on prior, well-established techniques
Security
Design to ensure that consumers can trust the integrity and source of provenance, and ensure the design is reviewed by experts
Content Ubiquity
Enable the inclusion of provenance for all common media types, including documents
Flexible Locality
Enable both online and offline (asset-only) storage and consumption/validation of provenance
Global Universality
Design for the needs of interested users throughout the world
Accessibility
Ensure that the technology can be used in a way that conform to recognized accessibility standards, such as WCAG
Harms and Misuse
Design to avert and mitigate potential harms, including threats to human rights and disproportionate risks to vulnerable groups
Evolving
Continuous review of the specification against these goals to ensure that they remain our priority
2. Glossary
2.1. Introductory terms
2.1.1. Actor
A human or non-human (hardware or software) that is participating in the C2PA ecosystem. For example: a camera (capture device), image editing software, cloud service or the person using such tools.
An organization or group of
actors
may also be considered an
actor
in the C2PA ecosystem.
2.1.2. Claim generator
The non-human (hardware or software)
actor
that generates the
claim
about an
asset
as well as the
claim signature
, thus leading to the
asset
's associated
C2PA Manifest
.
2.1.3. Signer
The credential holder of a private key that is used to sign the
claim
. The
signer
is identified by the subject of the credential.
2.1.4. Manifest consumer
An
actor
who consumes an
asset
with an associated
C2PA Manifest
for the purpose of obtaining the
provenance data
from the
C2PA Manifest
.
2.1.5. Validator
A
Manifest Consumer
whose role is to perform the actions described in
validation
.
2.1.6. Action
An operation performed by an
actor
on an
asset
. For example, "create", "embed", or "apply filter".
2.2. Assets and Content
2.2.1. Digital content
The portion of an
asset
that represents the actual content, such as the pixels of an image, along with any additional technical metadata required to understand the content (e.g., a colour profile or encoding parameters).
2.2.2. Asset metadata
Non-technical information about the
asset
and its
digital content
.
2.2.3. Asset
A file or stream of data containing
digital content
,
asset metadata
and optionally, a
C2PA Manifest
.
For the purposes of this definition, we will extend the typical definition of "file" to include cloud-native and dynamically generated data.
2.2.4. Derived asset
A
derived asset
is an
asset
that is created by starting from an existing
asset
and performing
actions
to it that modify its
digital content
.
EXAMPLE:
An audio stream that has been shortened or a document where pages have been added.
2.2.5. Asset rendition
A representation of an
asset
(either as a part of an
asset
or a completely new
asset
) where the
digital content
has had a 'non-editorial transformation'
action
(e.g., re-encoding or scaling) applied.
EXAMPLE:
A video file that is re-encoded for reduced screen resolution or network bandwidth.
2.2.6. Composed asset
A composed asset is an
asset
that is created by building up a collection of multiple parts or fragments of
digital content
(referred to as
ingredients
) from one or more other
assets
. When starting from an existing
asset
, it is a special case of a
derived asset
- however a
composed asset
can also be one that starts from a "blank slate".
EXAMPLES:
A video created by importing existing video clips and audio segments into a "blank slate".
An image where another image is imported and super-imposed on top of the starting image.
2.3. Core Aspects of C2PA
2.3.1. Assertion
A data structure which represents a statement either made (or "created") by the
signer
or simply gathered at claim generation-time, concerning the
asset
. This data is a part of the
C2PA Manifest
.
2.3.2. Claim
A digitally signed and tamper-evident data structure that references a set of
assertions
, concerning an
asset
, and the information necessary to represent the
content binding
. If any
assertions
were redacted, then a declaration to that effect is included. This data is a part of the
C2PA Manifest
.
2.3.3. Claim signature
The digital signature on the
claim
using the private key of a
signer
. The
claim signature
is a part of the
C2PA Manifest
.
2.3.4. C2PA Manifest
The set of information about the
provenance
of an
asset
based on the combination of one or more
assertions
(including
content bindings
), a single
claim
, and a
claim signature
. A
C2PA Manifest
is part of a
C2PA Manifest Store
.
A
C2PA Manifest
can reference other
C2PA Manifests
.
2.3.5. C2PA Manifest Store
A collection of
C2PA Manifests
that can either be embedded into an
asset
or be external to its
asset
.
2.3.6. Content Credential
This is the preferred, non-technical, term for a
C2PA Manifest
. The
C2PA Manifest Store
therefore represents the Content Credentials of an asset.
Content Credentials also refers to the overall C2PA technology, and is therefore essentially treated as a plural noun. If a
C2PA Manifest
is a Content Credential, then multiple
C2PA Manifest
or the broader, universal concept is Content Credentials.
2.3.7. Active Manifest
The last manifest in the list of
C2PA Manifests
inside of a
C2PA Manifest Store
which is the one with the set of
content bindings
that are able to be validated.
2.3.8. Provenance
The logical concept of understanding the history of an
asset
and its interaction with
actors
and other
assets
, as represented by the
provenance data
.
2.3.9. Provenance data
The set of
C2PA Manifests
for an
asset
and, in the case of a
composed asset
, its
ingredients
.
A
C2PA Manifest
can reference other
C2PA Manifests
.
2.3.10. Authenticity
A property of
digital content
comprising a set of facts (such as the
provenance data
and
hard bindings
) that can be cryptographically verified as not having been tampered with.
2.3.11. Content binding
Information that associates
digital content
to a specific
C2PA Manifest
associated with a specific
asset
, either as a
hard binding
or a
soft binding
.
2.3.12. Hard binding
One or more cryptographic hashes that uniquely identifies either the entire
asset
or a portion thereof.
2.3.13. Soft binding
A content identifier that is either (a) not statistically unique, such as a
fingerprint
, or (b) embedded as an
invisible watermark
in the identified
digital content
.
2.3.14. Trust signals
The collection of information that can inform a
Manifest Consumer’s
judgment of the trustworthiness of an
asset
. These are in addition to the
signer
of a
claim
, upon which the fundamental trust model relies.
2.3.15. C2PA Trust List
A C2PA-managed list of X.509 certificate trust anchors that issue certificates to hardware & software
signers
that are trusted to sign
claims
.
2.4. Additional Terms
2.4.1. Fingerprint
A set of inherent properties computable from
digital content
that identifies the content or near duplicates of it.
EXAMPLE:
An
asset
can become separated from its
C2PA Manifest
due to removal or corruption of
asset
metadata. A
fingerprint
of the
digital content
of the
asset
could be used to search a database to recover the
asset
with an intact
C2PA Manifest
.
2.4.2. Invisible Watermark
Information incorporated in a substantially human imperceptible way into the
digital content
of an
asset
which can be used, for example, to uniquely identify the
asset
or to store a reference to a
C2PA Manifest
.
2.4.3. Visible Watermark
A perceptible component of the
digital content
carrying some human consumable information about the provenance of the
asset
.
2.4.4. Manifest Repository
A repository into which
C2PA Manifests
and
C2PA Manifest Stores
can be placed, and which can be searched using a
content binding
.
2.5. Overview
This image shows how all these various elements come together to represent the C2PA architecture.
Figure 3. Elements of C2PA
3. Normative References
3.1. Core Formats
CBOR
JSON
JSON-LD
JPEG universal metadata box format
(JUMBF)
3.2. Schemas
CDDL
JSON Schema
Dublin Core Metadata Initiative
3.3. Digital & Electronic Signatures
X.509 Certificates
JSON Web Algorithms
(JWA)
CBOR Object Signing and Encryption
(COSE)
Using RSA Algorithms with COSE Messages
Online Certificate Status Protocol
(OCSP)
Transport Layer Security (TLS) Extensions: Extension Definitions
Internet X.509 PKI Time-Stamp Protocol
CBOR Object Signing and Encryption (COSE): Header Parameters for Carrying and Referencing X.509 Certificates
Algorithms and Identifiers for the Internet X.509 Public Key Infrastructure Certificate and Certificate Revocation List (CRL) Profile
Internet X.509 Public Key Infrastructure: Additional Algorithms and Identifiers for DSA and ECDSA
Algorithm Identifiers for Ed25519, Ed448, X25519, and X448 for Use in the Internet X.509 Public Key Infrastructure
PKCS #1: RSA Cryptography Specifications Version 2.2
Edwards-Curve Digital Signature Algorithm (EdDSA)
JSON Advanced Electronic Signatures
(JAdES)
US Secure Hash Algorithms
X.509 Certificate General-Purpose Extended Key Usage (EKU) for Document Signing
Internet X.509 Public Key Infrastructure: Logotypes in X.509 Certificates
3.4. Embeddable Formats
ISO Base Media File Format
(BMFF)
PDF 1.7
PDF 2.0
JPEG 1
JPEG XT, ISO/IEC 18477-3
JPEG XL, ISO/IEC 18181-2:2021
PNG
SVG
GIF
ID3
Digital Negative or DNG
TIFF/EP
TIFF v6
)
RIFF
Multi-Picture Format (MPF)
Open Font Format
OpenType
3.5. Other
eXtensible Metadata Platform
(XMP)
JSON-LD serialization of XMP
IPTC Photo Metadata Standard
Exif
UUID
Uniform Resource Names (URNs)
Universally Unique IDentifiers (UUIDs)
ISO 8601
RFC 3339
RFC 2326
Media Fragments
Web Annotation Data Model
Brotli Compressed Data Format
RFC 5646, BCP 47
4. Standard Terms
The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "NOT RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in
BCP 14
,
RFC 2119
, and
RFC 8174
when they appear in any casing (upper, lower or mixed).
5. Versioning
5.1. Compatibility
As the Content Credentials specification has evolved, constructs such as box labels, assertions (and their fields), claims and time-stamps have also evolved. New assertions have been added, and some existing assertions and the claim have newer versions with additional fields. In addition, some constructs have been deprecated. In this specification, when a construct is marked as deprecated, that means that a claim generator shall not write that construct (or value), but that a validator should read it.
To facilitate interoperability between claim generators and validators, a claim generator declares which version of the specification it is using to generate the claim. When a claim generator declares that it is using a version of the specification, it is declaring that the active manifest of the asset is produced in accordance with that version of the specification and thus does not contain any deprecated constructs listed under that version of the specification in
Table 19, “Deprecated Constructs”
of
Appendix C,
Considerations for Deprecation
.
This specification does not dictate the specific technical manner for this declaration, but it is expected that guidance will be provided through other means.
A validator shall be compatible with at least one version of the specification, but may be compatible with additional versions. A validator that is compatible with a specific version of the specification shall support all non-deprecated constructs listed for that version. If the validator encounters a manifest that uses constructs from a version of the specification that the validator does not support (either because they are deprecated or unknown), it may ignore the deprecated construct and process the rest of manifest as if that construct were not present. Alternatively, the validator may treat the entire manifest as having unknown provenance, by returning either the
ingredient.unknownProvenance
or
manifest.unknownProvenance
status code as appropriate.
5.2. Version History
5.2.1. 2.1 - September 2024
This version focuses on both technical and editorial changes to the specification for the purposes of improving the security and reliability of Content Credentials. All publicly disclosed security vulnerabilities have been addressed, and the specification has been updated to reflect the latest best practices in the field.
Clear definitions of Manifest & Asset states
Well-formed Manifests
Valid Manifests
Trusted Manifests
Valid Assets
Clear definitions and processes for handling deprecation and versioning
New
c2pa
URN namespace for labelling manifests!
including a fully specified ABNF
New
ingredients v3
assertion
Supports richer models of ingredient-based workflows.
Support for
dataTypes
and
claimSignature
.
Fields renamed to be more consistent with other assertions.
Added new validation status fields to accompany the new status info
dc:title
and
dc:format
are now optional
New
c2pa.hash.bmff.v3
assertion
Supports hashing of fixed & variable block sizes for BMFF-based assets
New time-stamp manifest
Establishing a "time of existence" for a given asset.
Similar to an update manifest, but with the signer being a TSA
Improved model for doing standard RFC 3161 time-stamping.
sigTst2
& CTT time-stamping
Introduces the new C2PA TSA Trust List
Improvements in Validation
Detailed validation instructions for all standard assertions
Validation of ingredients is now required when using the
ingredients
assertion
Extended ingredient validation to provide more detailed status information
Support for validation of redacted assertions in ingredients
Addition of detailed requirements for validation of time-stamps
Hashed URIs to data boxes, and any custom boxes, are now validated
Defined procedure for handling manifests with matching unique IDs
Address "orphaned manifests" in the validation process
LOTS of new validation status codes, including a new "informational" code type
Improvements in documentation & security of hashing methods
BMFF-based assets
"general boxes"
ZIP
The format embedding section has been moved to its own annex
Added support for JPEG-XL
Improvements to soft bindings
Improvements to action assertions
Either a
c2pa.created
or a
c2pa.opened
is now mandatory in a standard manifest
Some new standard action types were added
It is now possible to have multiple action assertions in a single manifest
Action templates are now better explained with more examples.
RFC 3339-based regions of interest
The various types/forms of unique identifiers for assets have been clarified.
Added some missing compatibility support for JPEG Trust
Cleaned up all CDDLs, including removing any normative language
And various areas of editorial improvements
Redefined custom labels to a custom naming scheme.
Embedding in PDFs
LOTS of editorial improvements to prepare the document for standardization by ISO
5.2.2. 2.0 - January 2024
This version represents a significant departure from previous versions. It reduces the use of the term "actor", which no longer represents humans and organisations. In addition to validator-configured trust lists, it also introduces a new default trust list, the "C2PA Trust List", which is intended to cover certificates issued to hardware and software. This philosophical change led to the following functional changes in the specification:
Only X.509 certificates may be used for signing.
Improvements to the Validation & Trust Model sections
Introduces the concepts of "well-formed" and "valid" C2PA Manifests
Clarifies various aspects of the validation process
Refined metadata handling
removed the deprecated Exif, IPTC and Schema.org metadata assertions
defined a new general "metadata assertion" concept
c2pa.metadata
only allows a fixed set of schemas & values
the process for creating
c2pa.metadata
is now documented in more detail
XMP processing sections have been revamped to reflect relevant changes
improved recommendations concerning hashing of standard metadata locations outside the manifest
Removed the "W3C Verifiable Credentials" section
Removed any references to it and the VC Store.
Removed the
actors
field from the actions assertion
Removed identified humans from assertion metadata
Removed the "Training & Data Mining" assertion
Removed the "Endorsements" assertion
In addition, the following other changes were made to improve various aspects of the spec:
Version v2 version of the claim.
Removes deprecated and unused fields
Split
assertions
into
created_assertions
&
gathered_assertions
Only allows a single claim generator, which must be the signer
claim-generator-info
now has a specific
operating_system
field
Box-based hashing is now strongly recommended for any format that supports it
Removed the deprecated
c2pa.hash.bmff
assertion
Added a new
c2pa.watermarked
action
c2pa.font
actions are now just
font
actions
also
c2pa.font.info
is now just
font.info
Cleaned up rendering of CDDL schemas
Updated some normative references & removed notes about future versions
Lots of editorial improvements including fixed links
5.2.3. 1.4 - November 2023
Added support for embedding a C2PA Manifest into a ZIP-based format (e.g., EPUB, OOXML, ODF, OpenXPS)
Manifests can now be compressed into a special
brob
box.
Added support for multiple file, aka collection, hashing
Added new regions of interest for text-based formats (e.g., PDF, Office, EPUB, etc.)
Added new
c2pa.metadata
assertion to support Exif, IPTC, Schema.org and XMP
Major revision to TIFF embedding support
Added support for embedding C2PA Manifests inside of OpenType and TrueType fonts
Introduced support for object-level manifests in PDF
Extended the Link header support for embedded manifests
Clarified issues with box hashing
Clarified issues on signing including time stamping, PKIStatus & document signing EKU
Align with Exif 3.0
Improvements to the CDDL schemas
Many editorial improvements
5.2.4. 1.3 - April 2023
New v2 version of the actions assertion with support for many new options
New v2 version of the ingredient assertion with support for embedded data
New asset reference & asset type assertions
New data boxes, for storing arbitrary data inside the Manifest
New generic box hash methodology for a more inclusive byte range hashing
New "Regions of Interest" data structures that can be applied to various assertions
Added document signing EKU as an alternative default EKU for C2PA signers when a validator is not configured with an EKU list
Added a new
digitalSourceType
field for use by C2PA
Added support for many new formats: MPF, WebP, AIFF, AVI, GIF
Updated Entity diagram to reflect additions since 1.0
Updated COSE header definition for X.509 certificates to RFC 9360
Updated the guidance on PDF embedding and its relationship to PDF signatures
Updated information about JUMBF hashing and JUMBF box toggles
Deprecated v1 of the BMFF Hash
Clarified use of the JUMBF Protection Box in a C2PA Manifest
Clarified C2PA-specific requirement that all intermediate X.509 certificates be included in COSE signatures
Clarified that time-stamps are valid indefinitely
LOTS of editorial improvements!!
5.2.5. 1.2 - October 2022
Added details about how to embed a C2PA Manifest in DNG or TIFF
Added new
digitalSourceType
field to Actions
Changed
stds.iptc.photometadata
→
stds.iptc
to support IPTC video metadata
Clarified versioning of assertions when adding optional fields
5.2.6. 1.1 - September 2022
Define a mechanism to support salting box hashing
New
c2pa.hash.bmff.v2
assertion, with changes to hashing model, to improve security
Enable assertion metadata for the Claim
Replaced
claim_generator_hints
with
claim_generator_info
Added a new assertion to support the concept of Endorsements
Improvements to the
c2pa.actions
assertion
All Error & Status Codes are now prefixed with
c2pa
Define mechanism for redaction of W3C VC’s
Clarify validation of EKUs in certificates
Validation algorithm revised to reflect technical changes
Corrections to the CDDL and JSON schemas to match normative text
Revise figures to reflect changes
Various Editorial and Typographical Corrections
Update Normative References (incl. JUMBF & W3C VC Data Model)
5.2.7. 1.0 - December 2021
Initial Release
6. Assertions
6.1. General
It is expected that each claim generator, used by actors in the system that creates or processes an asset, will create or assemble one or more assertions about when, where, and how the asset was originated or transformed. An assertion is labelled data, typically (though not required to be) in a CBOR-based structure which represents a declaration about an asset. Some of these assertions will contain human-generated information (e.g., alternate text for accessibility) while others will come from machines (software/hardware) providing the information they generated (e.g., camera type).
Some examples of assertions are:
metadata (e.g., camera information such as maker or lens);
actions performed on the asset (e.g., clipping, color correction);
thumbnail of the asset or its ingredients;
content bindings (e.g., cryptographic hashes).
Certain assertions may be redacted by subsequent claims (see
Section 6.8, “Redaction of Assertions”
), but they cannot be modified once made as part of a claim.
6.2. Labels
6.2.1. Namespacing
String values in C2PA data structures may be organized into namespaces using a period (
.
) as a separator. The C2PA namespace,
c2pa
, shall be the beginning of any string value defined in this specification. Entity-specific namespaces shall begin with the Internet domain name for the entity similar to how Java packages are defined (e.g.,
com.litware
,
net.fineartschool
).
The period-separated components of an entity-specific namespace shall follow the variable naming convention (
[a-zA-Z0-9][a-zA-Z0-9_-]*
) specified in the POSIX or C locale, as defined in the ABNF below (
ABNF for Namespaces
).
ABNF for Namespaces
qualified-namespace = "c2pa" / entity entity = entity-component *( "." entity-component ) entity-component = 1( DIGIT / ALPHA ) *( DIGIT / ALPHA / "-" / "_" )
6.2.2. Label Naming
Each assertion has a label defined either by the C2PA specifications or an external entity. These labels are strings which are namespaced, as described in the preceding clause or by an entity. The most common labels will be defined in the
c2pa
namespace, but labels may use any namespace that follows the conventions. Labels are also versioned with a simple incrementing integer scheme (e.g.,
c2pa.actions.v2
). If no version is provided, it is considered as
v1
. The list of publicly known labels can be found in
Chapter 18,
C2PA Standard Assertions
.
Previous versions of this document also provided for namespacing for well-established standards, but that has been superseded by simply having them via entity-specific namespaces (e.g.,
org.iso
,
org.w3
).
ABNF for Assertion Labels
namespaced-label = qualified-namespace label qualified-namespace = "c2pa" / entity entity = entity-component *( "." entity-component ) entity-component = 1( DIGIT / ALPHA ) *( DIGIT / ALPHA / "-" / "_" ) label = 1*( "." label-component ) label-component = 1( DIGIT / ALPHA ) *( DIGIT / ALPHA / "-" / "_" )
The period-separated components of a label follow the variable naming convention (
[a-zA-Z][a-zA-Z0-9_-]*
) specified in the POSIX or C locale, with the restriction that the use of a repeated underscore character (
__
) is reserved for labelling multiple assertions of the same type.
6.3. Versioning
When an assertion’s schema is changed, it should be done in a backwards-compatible manner. This means that new fields may be added and existing ones may be marked as deprecated (i.e., can be read, but never written). Existing fields shall not be removed. The label would then consist of an incremented version number, for example moving from
c2pa.hash.bmff
(deprecated) to
c2pa.hash.bmff.v2
.
Since the addition of optional fields can be done while maintaining backwards compatibility, such fields may be added to an existing assertion’s schema without a change to the version number.
Deprecated fields for C2PA standard assertions shall be indicated in
Chapter 18,
C2PA Standard Assertions
. Claim generators shall not insert data into deprecated assertion fields when creating assertions.
In those situations where a non-backwards compatible change is required, instead of increasing the label’s version number, the assertion shall be given a new label.
For example,
c2pa.ingredient
might be changed to the fictional
c2pa.component
.
6.4. Multiple Instances
Multiple assertions of the same type can occur in the same manifest, but since assertions are referenced by claims via their label, the assertion labels are required to be unique. This is accomplished by adding a double-underscore and a monotonically increasing index to the label. For example, if a manifest contains a single assertion of type
c2pa.metadata
, then the assertion label will be
c2pa.metadata
. If a manifest contains three assertions of this type, the labels will be
c2pa.metadata
,
c2pa.metadata__1
and
c2pa.metadata__2
.
When a label includes a version number, that version number is part of the label itself. As such, when there are multiple instances, the instance number continues to follow the label - e.g.,
c2pa.ingredient.v2__2
.
6.5. Schema Validation
The schemas provided in this document, as well as the machine readable ones that are downloaded-able from the C2PA website, should only be used for aids in understanding the syntax to be read or written. It is not necessary, nor it is recommended, for a validator to perform any form of schema validation.
6.6. Assertion Store
The set of assertions referenced by a
claim
in a manifest are collected together into a logical construct that is referred to as the
assertion store
. The assertions and assertion store shall be stored as described in
Section 11.1, “Use of JUMBF”
; in particular, each assertion referenced in a claim’s
created_assertions
or
gathered_assertions
(but not
redacted_assertions
) shall be present in the assertion store located in the same C2PA Manifest as the claim.
In each manifest, there is a single assertion store. However, as an asset may have multiple manifests associated with it, each one representing a specific series of assertions, there may be multiple assertion stores associated with an asset.
6.7. Embedded vs Externally-Stored Data
Some assertion data, due to its size or an infrequent need for it, may be externally hosted. Such data are not embedded in the assertion store, but instead are referenced by URI. This is accomplished through a cloud data assertion (see
Section 18.10, “Cloud Data”
). Unlike embedded assertion data, cloud data is not retrieved nor validated as part of manifest validation, and are only retrieved and validated when specifically needed by an application according to a different set of validation rules as described in
Section 15.10, “Validate the Assertions”
.
6.8. Redaction of Assertions
Assertions that are present in an asset-embedded manifest may be removed from that asset’s manifest when the asset is
used as an ingredient
. This process is called redaction.
Redaction involves either removing the entire assertion from the manifest’s assertion store or retaining the labelled assertion container but replacing its data with zeros (binary
0x00
values). In addition, a record that something was removed shall be added to the
claim
in the form of a
URI reference
to the redaction assertion in the
redacted_assertions
field of the claim. It is also strongly recommended that the claim generator should add a
c2pa.redacted
action assertion
with a
redacted
field as described in
Section 18.12.5, “Parameters”
.
When redacting an ingredient assertion that references a C2PA Manifest, the associated manifest shall be removed from the C2PA Manifest Store if no other references to it remain after redacting.
Because each assertion’s
URI reference
includes the assertion label, it is also known what type of information (e.g., thumbnail, metadata, etc.) was removed. This enables both humans and machines to apply rules to determine if the removal was acceptable.
Unless the redaction of the assertion also requires modification to the digital content, an
update manifest
shall be used to document the redaction as it makes a statement about the non-changes to the content.
Claim generators shall not redact assertions with a label of
c2pa.actions
or
c2pa.actions.v2
as this assertion type represents essential information in understanding the history of an asset. They shall also not redact any
hard binding to content
assertion - either a
c2pa.hash.data
,
c2pa.hash.boxes
,
c2pa.hash.collection.data
,
c2pa.hash.bmff.v2
(deprecated), or
c2pa.hash.bmff.v3
, as these assertions are necessary for determining the integrity of the asset.
7. Data Boxes
7.1. General
Data boxes provide a way to include arbitrary data into the C2PA Manifest that is referenced from an assertion, instead of embedding it directly into a field of the assertion as a binary string. These data boxes are placed in the
Data Box Store
and each one will be a single CBOR Content Type box (
cbor
).
The data of a data box is provided directly as the value of the
data
field, which is a
bstr
, so any binary data can be provided. The type of the data shall be identified using the
dc:format
field, with a standard IANA media type.
IANA structured suffixes (
https://www.iana.org/assignments/media-type-structured-suffix/media-type-structured-suffix.xhtml
), such as
+json
and
+zip
, are also supported as values of the
dc:format
field.
Sometimes, it may also be necessary to provide one or more
asset types
as the value of the
data_types
field for more clarity on the format and usage of that data.
A data box shall have a label of
c2pa.data
and follows the
rules of assertion labels
with respect to multiple instances.
7.2. Schema and Example
The schema for this type is defined by the
data-box-map
rule in the
CDDL Definition
in
CDDL for data box
.:
CDDL for data box
; box allowing for the storage of arbitrary data data-box-map = { "dc:format": format-string, ; IANA media type of the data "data" : bstr, ; arbitrary text/binary data ? "data_types": [1* $asset-type-map], ; additional information about the data's type }
8. Unique Identifiers
8.1. Uniquely Identifying C2PA Manifests and Assets
Every C2PA Manifest is uniquely identified and referenced by a Uniform Resource Name
RFC 8141, URNs
from the
c2pa
URN namespace, and a C2PA asset is uniquely identified by the
c2pa
URN value of its active manifest. The ABNF for the C2PA URN is described by
ABNF for C2PA URN
.
A
c2pa
URN shall consist of two mandatory and two optional components, in the following order, with colons (
:
) between each section.
URN identifier (
urn:c2pa
): REQUIRED
UUID v4, in string representation (as per RFC 9562, section 4): REQUIRED
Claim Generator identifier string : OPTIONAL
Version and Reason string (as described below) : OPTIONAL
When present, the "Claim Generator identifier" string shall consist of no more than 32 characters from the ASCII range (as per RFC 20), but which are not Control Characters (RFC 20, 5.2) or Graphic Characters (RFC 20, 5.3).
When present, the "Version and Reason" string shall consist of a positive integer, followed by an underscore (
_
) and then another positive integer. The details of each of these values and how they are to be used is described in
Versioning Manifests Due to Conflicts
. In addition, when a "Version and Reason" string is present, a "Claim Generator identifier" string shall also be present but it may be empty.
ABNF for C2PA URN
c2pa_urn = c2pa-namespace UUID [claim-generator [version-reason]] c2pa-namespace = "urn:c2pa:" ; this definition is taken from RFC 9562 UUID = 4hexOctet "-" 2hexOctet "-" 2hexOctet "-" 2hexOctet "-" 6hexOctet hexOctet = HEXDIG HEXDIG DIGIT = %x30-39 HEXDIG = DIGIT / "A" / "B" / "C" / "D" / "E" / "F" ; ASCII, but not Control Characters or Graphic Characters visible-char-except-space = %x21-7E / %x80-FF ; claim-generator-identifier is a string of 0 to 32 visible-char-except-space characters ; this means that an empty string is valid claim-generator = ":" claim-generator-identifier claim-generator-identifier = 0*32visible-char-except-space ; version-reason is a string consisting of a positive integer ; followed by an underscore and a positive integer version-reason = ":" version "_" reason version = 1*DIGIT reason = 1*DIGIT
Examples:
urn:c2pa:F9168C5E-CEB2-4FAA-B6BF-329BF39FA1E4
urn:c2pa:F9168C5E-CEB2-4FAA-B6BF-329BF39FA1E4:acme
urn:c2pa:F9168C5E-CEB2-4FAA-B6BF-329BF39FA1E4:acme:2_1
urn:c2pa:F9168C5E-CEB2-4FAA-B6BF-329BF39FA1E4::2_1
Previous versions of this specification used
RFC 9562, UUIDs
URN, and had the identifier of the claim generator at the beginning of the URN. However, this was found to be not in compliance with either
RFC 9562, UUIDs
or
RFC 8141, URNs
.
This
c2pa
URN identifier is used in various parts of a C2PA-enabled workflow, such as when identifying an asset as an
ingredient
in a derived or composed asset.
8.2. Versioning Manifests Due to Conflicts
Situations may arise where it is necessary to re-label a C2PA Manifest due to a conflict of identifiers. For example, if a claim generator had already added an ingredient manifest into the asset’s C2PA Manifest Store, then later added another ingredient which had a manifest with the same label in its manifest store, but this latter version of the manifest was different due, for example, to a manipulation of one of its assertion values. In such a case, the modified version of the ingredient manifest needs to be copied into the asset’s C2PA Manifest Store, but must be re-labeled.
To re-label a manifest:
If the current URN does not contain a "Claim Generator identifier string", then the claim generator shall append a
:
.
In all cases, the claim generator shall append a
:
to the URN followed by a monotonically increasing integer, starting with 1, followed by an underscore (
_
) and then an integer from the list below representing the reason for the re-labeling.
1: Conflict with another C2PA Manifest
For example, if the claim generator has to re-label a C2PA Manifest for the second time due to a conflict, the appended string would be
:2_1
.
8.3. Identifying Non-C2PA Assets
When working with assets that do not contain a C2PA Manifest, but the asset contains embedded XMP which include values for
xmpMM:DocumentID
and/or
xmpMM:InstanceID
as defined in
XMP Specification Part 2, 2.2
, those values shall be used as identifiers for the asset.
When working with assets that do not contain a C2PA Manifest and do not contain embedded XMP, the claim generator may use any method of its choosing to provide it with a unique identifier.
8.4. URI References
8.4.1. Standard URIs
All references to information in the manifest, whether stored internally to the asset (i.e., embedded) or stored externally to the asset (e.g., in the cloud), shall be referenced via JUMBF URI references as defined in ISO 19566-5:2023, C.2. These URIs shall be used either as part of a
hashed_uri
or
hashed_ext_uri
data structure.
When the reference is to a
compressed manifest
, the JUMBF URI shall not contain anything about the
brob
box, but the URI to the manifest is treated as if the manifest was not compressed. This means that the URI would include the label of the
c2ma
or
c2um
box, but not the label of the
c2cm
box. In addition, the URI reference to a compressed manifest shall not include the label of the
brob
box - but only the label of the compressed manifest itself.
8.4.2. Hashed URIs
8.4.2.1. Embedded
A
hashed_uri
is used when the URI is for something embedded in the same C2PA Manifest Store.
This specification provides an equivalent
hashed-uri-map
data structure (in
CDDL for hashed URI
) for schemas using a
CDDL Definition
:
CDDL for hashed URI
; The data structure used to store a reference to a URL within the same JUMBF and its hash. We use a socket/plug here to allow hashed-uri-map to be used in individual files without having the map defined in the same file $hashed-uri-map /= { "url": jumbf-uri-type, ; JUMBF URI reference ? "alg": tstr .size (1..max-tstr-length), ; A string identifying the cryptographic hash algorithm used to compute all hashes in this claim, taken from the C2PA hash algorithm identifier list. If this field is absent, the hash algorithm is taken from an enclosing structure as defined by that structure. If both are present, the field in this structure is used. If no value is present in any of these places, this structure is invalid; there is no default. "hash": bstr, ; byte string containing the hash value } ; with CBOR Head (#) and tail ($) are introduced in regexp, so not needed explicitly jumbf-uri-type /= tstr .regexp "self#jumbf=[\\w\\d\/][\\w\\d\\.\/:-]+[\\w\\d]"
Because assertion stores shall be located in the same C2PA Manifest box as the claim that refers to them, only
self#jumbf
URIs are permitted. These
self#jumbf
URIs may be relative to the entire C2PA Manifest Store, in which case they shall start with a
/
(U+002F, Slash), or relative to the current C2PA Manifest. URIs shall not contain the sequence
..
(a pair of U+002E, Full Stop).
Example 1. Example
self#jumbf
URIs
The following are examples of valid
self#jumbf
URIs:
self#jumbf=/c2pa/urn:c2pa:F095F30E-6CD5-4BF7-8C44-CE8420CA9FB7/c2pa.assertions/c2pa.thumbnail.claim.jpeg
is relative to the entire store (since it starts with
/
);
self#jumbf=c2pa.assertions/c2pa.thumbnail.claim.jpeg
would be relative to the manifest of the box containing the URI.
8.4.2.2. External
When referring to a resource that exists externally to the C2PA Manifest Store, a
hashed-ext-uri-map
data structure is used. It is a variation on the
hashed-uri
, in that it references an external URI instead of a
self#jumbf
. The
hashed-ext-uri
data structure is defined by the
hashed-ext-uri-map
rule in the following CDDL in
CDDL for hashed external URI
:
CDDL for hashed external URI
; The data structure used to store a reference to an external URL and its hash. ; We use a socket/plug here to allow hashed-ext-uri-map to be used in individual files ; without having the map defined in the same file $hashed-ext-uri-map /= { "url": ext-url-type, ; http/https URI reference "alg": tstr .size (1..max-tstr-length), ; A string identifying the cryptographic hash algorithm used to compute the hash on this URI's data, taken from the C2PA hash algorithm identifier list. Unlike alg fields in other types, this field is mandatory here. "hash": bstr, ; byte string containing the hash value ? "dc:format": format-string, ; IANA media type of the data ? "size": size-type, ; Number of bytes of data ? "data_types": [1* $asset-type-map], ; additional information about the data's type } ; with CBOR Head (#) and tail ($) are introduced in regexp, so not needed explicitly ext-url-type /= tstr .regexp "https?:\/\/[-a-zA-Z0-9@:%._\\+~#=]{2,256}\\.[a-z]{2,6}\\b[-a-zA-Z0-9@:%_\\+.~#?&//=]*"
In keeping with common practice, it is recommended that the
https
scheme be used to retrieve assertion data to protect the privacy of the data in transit, but
http
is also permitted because the data’s integrity is protected by the
hash
field and this privacy may not be required in all circumstances. Authors of manifests with external URIs should choose the scheme to suit their needs.
The optional
dc:format
field, when present, provides an alternative to the
Content-Type
field of the http(s) headers. If present, this field shall be used as the required format retrieved during any content negotiate/request. Sometimes, it may also be necessary to provide one or more
asset types
as the value of the
data_types
field for more clarity on the format and usage of that data.
An optional
size
field is also provided to specify the size of the data to be retrieved. This may be useful to a validator as a hint in addition to the hash.
It could be used to provide information about whether to perform downloading or validation or both.
8.4.2.3. Hashing JUMBF Boxes
When creating a URI reference to any JUMBF box (e.g.,
assertions
and
data boxes
), the hash shall be performed over the contents of the structure’s JUMBF superbox, which includes both the JUMBF Description Box and all content boxes therein (but does not include the structure’s JUMBF superbox header).
More details on hashing can be found at
Section 13.1, “Hashing”
.
As described in the latest version of JUMBF (ISO 19566-5:2023), and shown in
Figure 4, “Example
c2pa.actions
assertion”
, a new
Private
field can be present as part of any JUMBF Description box. This C2PA specification defines the C2PA salt as a
Private
field whose value is a standard box consisting of:
a box length (LBox, as a 4-byte big-endian unsigned integer);
a box type (TBox, 4-byte big-endian unsigned integer, with a value of
c2sh
(for C2PA salt hash));
and payload data (consisting of randomly-generated binary data of either 16 or 32 bytes in length).
Figure 4. Example
c2pa.actions
assertion
9. Binding to Content
9.1. Overview
A key aspect to the
standard C2PA manifest
is the presence of one or more data structures, called content bindings, that can uniquely identify portions of the asset. There are two types of bindings that are supported by C2PA - hard bindings and soft bindings. A hard binding (also known as a cryptographic binding) enables the validator to ensure that (a) this manifest belongs with this asset and (b) that the asset has not been modified, by determining values that can match only this asset and no other, not even other assets derived from it or renditions produced from it. A soft binding is computed from the digital content of an asset, rather than its raw bits. A soft binding is useful for identifying derived assets and asset renditions.
A single manifest shall not contain more than one assertion defining a hard binding but may contain zero or more assertions defining soft bindings.
9.2. Hard Bindings
9.2.1. Hashing using byte ranges
The simplest type of hard binding that can be used to detect tampering is a cryptographic hashing algorithm, as described in
Section 13.1, “Hashing”
, over some or all of the bytes of an asset. This approach can be used on any type of asset, but should only be considered for formats that don’t support one of the forms of box-based hashing.
When using this form of hard binding, a
data hash assertion
is used to define the range of bytes that are hashed (and those that are not). Because a data hash assertion defines a byte range, it is flexible enough to be usable whether the asset is a single binary or represented in multiple chunks or portions.
9.2.2. Hashing using a general box hash
When an asset’s format is a non-BMFF-based box format, such as JPEG, PNG, GIF or others listed
here
, then a
general box hash
assertion should be used. This assertion consists of an array of structures, each one listing one or more boxes (by their name/identifier) and a hash that covers that data of those boxes (and any possible data that may be present in the file between them), along with the algorithm used for
hashing
.
9.2.3. Hashing a BMFF-formatted asset
If the asset is based on
ISO BMFF
then a hard binding optimized for the box-based format (called
BMFF-based hash assertions
) may be used instead.
For a monolithic MP4 file asset where the
mdat
box is validated as a unit, the assertion is validated nearly identically to a data hash assertion. It simply uses a box exclusion list instead of byte ranges to define the range of bytes that are hashed (and those that are not).
For fragmented MP4 (fMP4) files, the assertion itself shall be combined with chunk-specific hashing information which is located as specified in
Section A.4, “Embedding manifests into BMFF-based assets”
.
9.2.4. Hashing a Collection
In workflows where the C2PA Manifest will refer to a collection of assets, instead of a single asset, the
collection data hash assertion
shall be used as the method to specify the hard bindings for the assets in the collection.
For example, a collection data hash assertion can be used to describe each folder of a training data set for an AI/ML model.
9.2.5. Asset Metadata Bindings
Signers
of the C2PA Manifest are not required to sign the asset metadata not contained within the C2PA Manifest. In such a case, the asset metadata shall be excluded by
data hash assertions
and their boxes shall not be listed by
general box hash assertions
or
BMFF-based hash assertions
.
Not including asset metadata in a
data hash assertion
is a security concern, which is why using a
general box hash assertion
, when possible, is preferred if not signing the asset metadata.
Any asset metadata values that are supported by the
common metadata assertion
, as described in
Appendix B,
Implementation Details for
c2pa.metadata
, and can be asserted by the signer should be copied into such an assertion and included in the C2PA Manifest.
9.3. Soft Bindings
Soft bindings are described using
soft binding assertions
such as a fingerprint computed from the digital content or an invisible watermark embedded within the digital content. These soft bindings enable digital content to be matched even if the underlying bits differ.
For example, an asset rendition in a different resolution or encoding format.
Additionally, if a C2PA manifest is removed from an asset, but a copy of that manifest remains in a provenance store elsewhere, the manifest and asset may be matched using available soft bindings.
Because they serve a different purpose, a soft binding shall not be used as a hard binding.
9.3.1. List of Allowed Soft Binding Algorithms
All soft bindings shall be generated using one of the algorithms listed in the
soft binding algorithm list
as supported by this specification.
10. Claims
10.1. Overview
A
claim
gathers together all the assertions about an asset at a given time including the set of assertions for
binding to the content
. The claim is then cryptographically hashed and signed as described in
Section 10.3.2.4, “Signing a Claim”
. A claim has all the same properties as an assertion including being assigned the label (
c2pa.claim.v2
) but it does not support the use of
assertion metadata
. A claim is encoded as CBOR data, and such, shall comply with the
"Core Deterministic Encoding Requirements" of CBOR
.
Previous versions supported the use of assertion metadata with claims, but this has been deprecated.
A previous version of this specification used the label
c2pa.claim
and associated
claim-map
for the Claim, but those have now been deprecated. Validators shall still accept this label (and associated
claim-map
), but claim generators should not produce such a claim.
10.2. Syntax
10.2.1. Schema
The schema for this type is defined by the
claim-map-v2
and
claim-map
rules in the following
CDDL Definition
for claims with labels
c2pa.claim.v2
and
c2pa.claim
, respectively:
; CDDL schema for a claim map in C2PA claim-map = { "claim_generator": tstr, ; A User-Agent string formatted as per http://tools.ietf.org/html/rfc7231#section-5.5.3, for including the name and version of the claims generator that created the claim "claim_generator_info": [1* generator-info-map], "signature": jumbf-uri-type, ; JUMBF URI reference to the signature of this claim "assertions": [1* $hashed-uri-map], "dc:format": tstr, ; media type of the asset "instanceID": tstr .size (1..max-tstr-length), ; uniquely identifies a specific version of an asset ? "dc:title": tstr .size (1..max-tstr-length), ; name of the asset, ? "redacted_assertions": [1* jumbf-uri-type], ; List of JUMBF URI references to the assertions of ingredient manifests being 
