# Research Notes for open-vsx-ld.org

## 1. Meta-Manager

**Repository:** https://github.com/magenticmarketactualskill/meta-manager

**Purpose:** A Ruby gem that manages JSON-LD metadata files in source code repositories.

**Key Features:**
- Dual-State Management: Switch between EXPANDED (distributed metadata near source files) and CONTRACTED (centralized metadata in mirror directory)
- JSON-LD Support: Uses standard JSON-LD format for semantic metadata
- File and Folder Metadata: Attach metadata to both files and directories
- URI-Based Linking: Link metadata to source files using standardized URIs
- Tool Integration: Support multiple metadata tools with prefix-based contexts

**Metadata Format:**
```json
{
  "color": "red",
  "fontWeight": "bold",
  "@context": "style:default",
  "@id": "sc:path/to/file.ext"
}
```

**Key Concepts:**
- Uses compact IRIs (e.g., `sc:` for source code, `style:` for tool-specific schemas)
- Metadata stored in `.meta-manager/` directories
- File metadata: `.file__filename.ext/`
- Folder metadata: `.folder__dirname/`
- Configuration in `.meta-manager/config.json`

**Relevance to open-vsx-ld:**
- Demonstrates how to use JSON-LD for file/folder-level metadata
- Shows pattern for plugin collaboration through shared metadata format
- Provides model for semantic metadata management in development tools


## 2. Open VSX Registry

**Website:** https://open-vsx.org/
**Repository:** https://github.com/eclipse/openvsx

**Purpose:** A vendor-neutral open-source alternative to the Visual Studio Marketplace for VS Code extensions.

**Key Components:**
- **Server Application:** Manages VS Code extensions in a database
- **Web Application:** Similar to VS Code Marketplace UI
- **CLI Tool:** For publishing extensions (similar to vsce)

**Architecture:**
- Server: Spring-based backend (Java/Kotlin)
- WebUI: Frontend application
- CLI: Command-line tool for publishing
- Database: PostgreSQL for extension metadata
- Storage: Supports Google Cloud, Azure Blob, Amazon S3

**Key Features:**
- Extension registry and marketplace
- OAuth authentication (GitHub, Eclipse)
- Extension publishing and versioning
- Search and discovery
- Download statistics
- Public instance at open-vsx.org

**Relevance to open-vsx-ld:**
- Provides the base platform that open-vsx-ld will refine
- Extension marketplace model to be enhanced with semantic capabilities
- Need to maintain compatibility while adding JSON-LD metadata layer
- Upgrade path should be seamless for existing users


## 3. JSON-RPC-LD

**Repository:** https://github.com/magenticmarketactualskill/json-rpc-ld

**Purpose:** A lightweight extension to JSON-RPC 2.0 that incorporates semantic expressiveness of JSON-LD and validation capabilities of SHACL.

**Key Innovations:**
- Extends JSON-RPC 2.0 with mandatory `@context` member in params/result objects
- Enables semantic interoperability between plugins
- Uses SHACL shapes for validation and documentation
- All data types must be explicitly defined through JSON-LD contexts

**Example Structure:**
```json
{
  "jsonrpc": "2.0",
  "method": "getUser",
  "params": {
    "@context": {
      "id": "@id",
      "User": "http://example.org/User",
      "userId": "http://example.org/User#id"
    },
    "@type": "User",
    "userId": 123
  },
  "id": 1
}
```

**Relevance to open-vsx-ld:**
- Provides the communication protocol for plugin collaboration
- Enables semantic validation of plugin interactions
- Allows plugins to understand each other's data structures
- Supports constrained pluggable hierarchies through SHACL shapes


## 4. JSON-LD (JSON for Linked Data)

**Website:** https://json-ld.org/
**Status:** W3C Recommendation (since January 16, 2014)

**Purpose:** A lightweight Linked Data format that helps JSON data interoperate at Web-scale.

**Key Characteristics:**
- Based on the successful JSON format
- Easy for humans to read and write
- Machine-readable and standards-based
- Ideal for programming environments, REST services, unstructured databases
- Creates a network of interconnected data across Web sites

**Core Concept:**
Uses `@context` to map terms to IRIs (Internationalized Resource Identifiers), enabling semantic meaning:

```json
{
  "@context": "https://json-ld.org/contexts/person.jsonld",
  "@id": "http://dbpedia.org/resource/John_Lennon",
  "name": "John Lennon",
  "born": "1940-10-09",
  "spouse": "http://dbpedia.org/resource/Cynthia_Lennon"
}
```

**Available Implementations:** JavaScript, Python, Ruby, Go, Java, C#, PHP, Rust, TypeScript, and more

**Relevance to open-vsx-ld:**
- Foundation for semantic metadata in plugin state
- Enables plugins to understand and share structured data
- Provides standard way to express relationships between data
- Supports interoperability across different plugin systems


## 5. VS Code API

**Documentation:** https://code.visualstudio.com/api/references/vscode-api
**Source:** vscode.d.ts in VS Code repository

**Purpose:** Set of JavaScript APIs for Visual Studio Code extensions

**Key Namespaces:**
- **authentication:** OAuth and authentication providers
- **chat:** Chat participants and interactions
- **commands:** Register and execute commands
- **comments:** Comment controllers
- **debug:** Debugging functionality
- **env:** Environment information
- **extensions:** Extension management and inter-extension APIs
- **l10n:** Localization
- **languages:** Language features (IntelliSense, diagnostics, etc.)
- **lm:** Language models
- **notebooks:** Notebook support
- **scm:** Source control management
- **tasks:** Task execution
- **tests:** Test integration
- **window:** UI elements (editors, panels, notifications)
- **workspace:** File system and workspace management

**Extension Interoperability:**
Extensions can expose APIs to other extensions through the `activate` function's return value:
```javascript
export function activate(context) {
  let api = { sum(a, b) { return a + b; } };
  return api; // Public API surface
}
```

Other extensions can access this API:
```javascript
let mathExt = extensions.getExtension('genius.math');
let importedApi = mathExt.exports;
```

**Relevance to open-vsx-ld:**
- Provides compatibility layer for existing VS Code extensions
- Shows how extensions currently interact (limited to direct API calls)
- open-vsx-ld will enhance this with semantic metadata and JSON-RPC-LD
- Maintains backward compatibility while adding semantic capabilities

