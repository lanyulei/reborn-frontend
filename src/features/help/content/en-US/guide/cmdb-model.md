# Models and relations

A model defines what one kind of resource looks like: which fields it has, which values must not repeat, how the detail page is arranged, and which models it can relate to. All of this is maintained in [Models](/cmdb/model); the relations between models can be viewed as a graph in [Model Relations](/cmdb/topology).

Both pages require the "Models" menu permission. Creating, editing and deleting models, managing fields and relation types, configuring the detail layout and data scope, and exporting and importing model definitions each have their own button permission; without it the button is hidden. The mapping is in [Permissions](cmdb-overview.md#permissions).

## The Models page {#model-page}

[Models](/cmdb/model) has four tabs:

- "Models": cards of all models grouped. Each card shows the icon, name, model code and resource count; built-in models carry the "Built-in" tag and disabled ones the "Disabled" tag. Above, search by model code or name, or filter by "All", "Enabled" or "Disabled". Click a card to open the [model detail](#model-detail). "Export definitions" and "Import definitions" also sit above, see [Exporting and importing model definitions](#schema-bundle).
- "Relation types": see [Relation types](#relation-types).
- "Environments": see the [environment dictionary](#envs).
- "Data scope": see [Data scope](#scopes); shown only with the "Configure data scope" permission.

Everything listed here is every model, unrestricted by data scope.

The selected tab, along with the search keyword and the "Enabled / Disabled" filter on the Models tab, is kept in the URL: refreshing the page or sharing the link restores the same view.

### Groups {#groups}

Groups categorise models; the model list on the left of Instances is also arranged by group.

| Action | How                                                                                                                                                                            | Permission required |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| Create | Click "New group" and fill in the "Group code" and "Group name". The code follows the model code rules and cannot be changed after creation; the name is at most 64 characters | "Create model"      |
| Rename | Click the "Group settings" icon next to the group title and choose "Rename group"                                                                                              | "Edit model"        |
| Delete | Click the "Group settings" icon next to the group title and choose "Delete". Built-in groups, and groups that still contain models, cannot be deleted                          | "Delete model"      |

An empty group has a "New model" link; a model created from it lands directly in that group.

## Create a model {#create-model}

To bring a new kind of device or service under management, first create the model, then define its fields, and finally configure its relations to other models.

1. On the "Models" tab click "New model".
2. Fill in the form, see the table below.
3. After saving, click the model card to open the model detail and continue [defining fields](#fields).

| Field         | Description                                                      | Limit                                                                                                                               |
| ------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| "Model code"  | The model's unique identifier, used by imports, sync and the API | Starts with a lowercase letter; lowercase letters, digits and underscore only; 2 to 64 characters. Cannot be changed after creation |
| "Model name"  | The name shown everywhere                                        | Required, at most 64 characters                                                                                                     |
| "Category"    | The group the model belongs to                                   | Defaults to the first group                                                                                                         |
| "Icon"        | Shown in Instances and the model relation graph                  | Optional                                                                                                                            |
| "Description" | Shown at the top of the model detail                             | Optional, at most 512 characters                                                                                                    |

A newly created model is enabled and counts as a "Custom" model.

## Model detail {#model-detail}

Click a model card to open the detail. The top shows the icon, name, description, category and resource count; with the "Instances" menu permission, clicking the resource count jumps to this model's resource list. The actions on the right:

| Button               | Permission required        | Description                                                                                                                                         |
| -------------------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Edit"               | "Edit model"               | Change the name, category, status, icon and description. The model code cannot be changed                                                           |
| "Disable" / "Enable" | "Edit model"               | Disabling asks for confirmation; enabling takes effect directly. The effects are below                                                              |
| "Delete"             | "Delete model"             | Built-in models lack this button. A custom model must meet several conditions to be deletable, see [The model cannot be deleted](#faq-delete-model) |
| "Export definitions" | "Export model definitions" | Exports this one model only, see [Exporting and importing model definitions](#schema-bundle)                                                        |

After a model is disabled:

- It no longer appears in the model list on the left of Instances.
- Its resources can no longer be created or imported, and resources in the recycle bin cannot be restored.
- Sync no longer writes resources to it.
- Existing resources are left as they are and return to normal once it is enabled again.

A custom model cannot be deleted in any of the following cases:

- It still has resources, including deleted ones sitting in the recycle bin (those must be deleted permanently first).
- A relation type uses it as source or target.
- Another model's "Resource reference" field references it.

Four tabs below: "Fields", "Relations", "Uniqueness", "Detail layout".

## Fields {#fields}

The "Fields" tab lists field cards by group; each card shows the field name, field code and type, required fields carry a star after the name, and resource-reference fields name the referenced model. Cards may also carry these marks:

| Mark               | Meaning                                              |
| ------------------ | ---------------------------------------------------- |
| "Unique"           | This field alone forms a unique rule                 |
| "Composite"        | This field appears only in a multi-field unique rule |
| "Sync (read-only)" | The field is owned "Sync (read-only)"                |
| "Deprecated"       | The field is deprecated                              |

Hover a card and "Edit" and "Deprecate" appear; the "Manage fields" permission is required.

### Create a field {#create-field}

1. Click "New field".
2. Fill in the "Field name", "Field code" and "Field type".
3. Add the per-type options, see [Options by type](#field-options) below.
4. Set the resource-management-specific items, see the table below.
5. Save.

| Item          | Description                                                                                                                                                                        | Default          |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| "Field name"  | The name shown in forms, lists and details, at most 64 characters                                                                                                                  |                  |
| "Field code"  | Starts with a lowercase letter; lowercase letters, digits and underscore only; 1 to 64 characters. Used by import file headers and field maps                                      |                  |
| "Field type"  | Single-line text, integer, decimal, yes/no, dropdown, date & time, IP address, resource reference, JSON. A dropdown saved with "Allow multiple" on becomes the "Multi-select" type | Single-line text |
| "Field group" | Which group the field falls into on the detail page and in forms. Absent when the model has no field groups yet, or you lack the "Configure detail layout" permission              | "Others"         |
| "Sort"        | Smaller numbers come first                                                                                                                                                         | 0                |
| "Owner"       | See [Field owner](#field-owner)                                                                                                                                                    | "Manual"         |
| "Required"    | Must have a value when resources are created, edited or imported                                                                                                                   | Off              |
| "In list"     | With it on, the field becomes a column of the Instances list                                                                                                                       | On               |
| "Indexed"     | Speeds up exact filtering on this field; enable only for frequently filtered fields                                                                                                | Off              |
| "Sensitive"   | See [Sensitive fields](#sensitive)                                                                                                                                                 | Off              |

The field code and type cannot be changed after creation, nor can "Allow multiple" on a dropdown or the referenced model of a resource-reference field. Everything else can be edited at any time. Changes take effect on existing resources immediately, but old values are not re-validated; that happens the next time the resource is edited and saved under the new rules.

### Options by type {#field-options}

Every type can set "Required" and "Help text". "Help text" is shown below the field in forms, at most 256 characters. The rest varies by type:

| Field type | Options |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Single-line text | "Min length", "Max length", "Format check (regex)"; an empty regex skips the check |
| Integer, decimal | "Minimum", "Maximum" |
| Dropdown | "Options": each option has an "Actual value" and a "Display value"; at least one, at most 100, actual values must not repeat. Saving and filtering use the actual value; the display value is only shown, and the actual value shows when it is empty. With many options use "Add in bulk" to paste them at once, one per line, written `actual value | display value` when a display value is needed. "Allow multiple": with it on one resource can select several options at once, and the field is saved as the "Multi-select" type |
| Multi-select | Same options as Dropdown. The value on a resource is the list of selected actual values; selecting none counts as empty (refused when required). Cannot be used in a unique rule |
| Resource reference | "Referenced model": the field's value can only be a resource of that model |
| Other types | No extra options |

Except for JSON and Resource reference, every type can also set a "Default value": when a resource is created (manually, or a create row in an import) without this field, the default is filled in; edits and update imports never backfill it, and existing resources do not change when the default changes. The default must satisfy the field's own type and rules: one option for Dropdown, one or more for Multi-select, integers and decimals within range, single-line text within length and matching the regex. When the options change and no longer include the default, saving is refused; change the default first.

These rules are validated when resources are created, edited and imported.

Click "Preview form" to see the creation form of this model, try filling it and click "Validate" to check. The preview saves nothing, and owner and resource-reference fields have no options in it.

### Field owner {#field-owner}

The owner decides who maintains the field's value; it only matters for resources synced from a sync source:

| Owner                | Can it be edited by hand        | What sync writes                                                                         |
| -------------------- | ------------------------------- | ---------------------------------------------------------------------------------------- |
| "Manual"             | Yes                             | Nothing                                                                                  |
| "Sync (read-only)"   | No; greyed out in the edit form | Every sync follows the source; the value is cleared when the source no longer reports it |
| "Sync (overridable)" | Yes                             | Overwritten when the source has a value; kept when the source does not report it         |

Manually entered resources and resources detached from sync have no sync maintaining them; their "Sync (read-only)" fields can be filled in by hand as usual.

### Sensitive fields {#sensitive}

Sensitive field values always show as `******` in lists, details, change history, the audit, search results and export files. When editing a resource, leaving the value empty or keeping `******` does not overwrite the stored value; only entering new content updates it.

Sensitive fields have a few more limits:

- They cannot be used as filters in the resource list, and global search does not match their values.
- They cannot be used in unique rules. A field already used by a unique rule cannot be made sensitive; remove it from the rule first.

### Field groups {#field-groups}

Click "New group" to add a group; the icon next to a group title renames or deletes it, and group titles are at most 64 characters. Deleting a group does not delete fields; its fields move to "Others". These actions require the "Configure detail layout" permission.

Field groups are really part of the detail layout; finer adjustments (picking fields for a group, reordering) are done in the [detail layout](#view-layout).

### Deprecate a field {#deprecate-field}

A field no longer in use cannot be deleted outright; it can only be deprecated. Afterwards the field is gone from the resource list, detail, forms and filters and is no longer validated; existing data is kept. The field card stays on this tab with the "Deprecated" mark.

A field still used by a unique rule cannot be deprecated; remove it from the rule first, or delete the rule.

> [!WARNING]
> Deprecating cannot be undone: a deprecated field card has no actions and cannot be recovered from the page. Be sure it is no longer needed before deprecating.

## Uniqueness rules {#unique-rules}

The "Uniqueness" tab defines which field values must not repeat, for example the management IP, or the combination of data center and slot. Resource names are already unique within a model; no rule is needed for them.

1. Click "New unique rule" and fill in the "Rule name", at most 64 characters.
2. Pick fields under "Fields". One field is single-field unique, several are composite; at most 5.
3. The platform checks whether existing resources repeat on this set of fields. Repeats are listed, the save button is unavailable, and the duplicated resources must be dealt with first.
4. Save.

Existing rules can be edited or deleted on their cards. Changing a rule's fields re-checks existing resources; deleting a rule stops duplicate checking for that set of fields. Creating, editing and deleting unique rules all require the "Manage fields" permission.

Once a rule is in effect, creating, editing, importing or restoring a resource with values duplicating an existing one is refused.

Note:

- At most 8 unique rules per model; at the limit the create button becomes a message.
- Deprecated fields, sensitive fields, and decimal, yes/no and JSON fields cannot be used in unique rules.
- A resource with any of the rule's fields empty is not constrained by it.
- Resources in the recycle bin do not occupy values.
- Unique rules apply to sync as well. Synced data clashing with an existing resource is not written and goes to the [sync conflict](cmdb-sync.md#conflicts) list.

## Detail layout {#view-layout}

The "Detail layout" decides the arrangement of the resource detail page and the create and edit forms, in two parts:

- "Attribute groups": match the "Attributes" tab of the resource detail and the forms. Each group has a title and a set of fields, and a field can sit in only one group. With no attribute groups added, all fields show as one group. Fields placed in no group fall under "Others" in the resource detail.
- "Relation panels": match the "Relations" tab of the resource detail. Each panel picks one "Relation (direction)", and one relation direction can have only one panel. You can set the title, the "Columns" and "Collapsed by default". An empty title falls back to the relation type's forward or backward name; empty columns use the fields with "In list" enabled in the target model.

How to edit:

1. Click "Add attribute group" or "Add relation panel" to add a section. When no relation type applies to the model, relation panels cannot be added.
2. Use the move-up and move-down controls at a section's top right to reorder, or delete the section. Attribute groups and relation panels are ordered separately.
3. Click "Save". At least one section must remain.

Click "Reset to default" to return to the default layout: all fields in one group, one panel per applicable relation. The reset must be saved to take effect as well.

Without the "Configure detail layout" permission this tab is read-only.

> [!NOTE]
> Once you have configured a layout yourself, newly created relation types do not appear in the resource detail automatically; come back here and add the matching relation panel. With no relation panel in the layout, the resource detail shows no relations.

## Relation types {#relation-types}

A relation type defines between which two kinds of models relations may exist. They are maintained on the "Relation types" tab of [Models](/cmdb/model); the "Relations" tab of the model detail lists only the relation types involving the current model, for viewing.

Relations have a direction: from the source to the target. The topology graph of the resource detail and the cascade on retire both follow it.

### Create a relation type {#create-relation-type}

1. On the "Relation types" tab click "New relation type".
2. Fill in the form, see the table below.
3. Save.

| Field                           | Description                                                                                       | Default        |
| ------------------------------- | ------------------------------------------------------------------------------------------------- | -------------- |
| "Code"                          | The unique identifier, used in the relation columns of import files. Same rules as the model code |                |
| "Name"                          | The relation type's name, at most 64 characters                                                   |                |
| "Source model" / "Target model" | The models at the two ends. "Any model" may be chosen, but not for both ends at once              |                |
| "Forward name"                  | The panel title shown in the source resource's detail, for example "Installed components"         |                |
| "Backward name"                 | The panel title shown in the target resource's detail, for example "Installed in"                 |                |
| "Cardinality"                   | One to one, one to many or many to many, see below                                                | One to many    |
| "On retire"                     | What happens to relations of this kind when the source resource retires, see below                | "Block retire" |
| "Description"                   | Optional, at most 256 characters                                                                  |                |

Cardinality limits how many resources can be linked:

| Cardinality  | Meaning                                                                   |
| ------------ | ------------------------------------------------------------------------- |
| One to one   | Each source links one target; each target belongs to one source           |
| One to many  | One source may link many targets, while each target belongs to one source |
| Many to many | Unlimited                                                                 |

Retire policies:

- "Block retire": a source resource with any relation of this kind cannot retire; unlink them first.
- "Cascade retire": when the source resource retires, the related targets retire with it, continuing down their own relations.

The relation code, source model, target model and cardinality cannot be changed after creation; everything else can be edited. A relation type with existing relations cannot be deleted; the "Relations" figure in the table is the number of relations currently established. Creating, editing and deleting all require the "Manage relation types" permission.

> [!WARNING]
> "Cascade retire" applies to every resource, whether entered manually or synced, and cascades on sync-initiated retires too. Before choosing it for a relation type, confirm that the downstream resources really should retire together with the upstream one.

### Model relation graph {#model-graph}

[Model Relations](/cmdb/topology) draws models and relation types as a graph: nodes are models, edges are relation types, and the forward name and cardinality label each edge. Models without any relation are placed together at the bottom.

- The left side picks "All models" or one group.
- The search box above highlights models by name or code.
- Scroll to zoom, drag to pan; the bottom right corner can zoom in, zoom out and fit the view.
- Hover a node to see its code, group, instance count and whether it is built-in or custom; hover an edge to see the cardinality. Click a node to open the model detail.
- With many relation types, edge labels appear only while hovering the related node or edge.
- The graph shows only the models within your data scope; models outside it and their edges never appear.

## Exporting and importing model definitions {#schema-bundle}

Model definitions can be exported to a JSON file and imported into another environment — to carry models tuned in a test environment to production, or to keep as a backup. Both export and import cover definitions only, never resource instances.

### Export {#schema-export}

- "Export definitions" on the "Models" tab exports every model (disabled ones included) to `cmdb-schema-<date>.json`.
- "Export definitions" in the model detail exports that one model to `cmdb-schema-<date>-<model code>.json`.

The "Export model definitions" permission is required. The file contains:

| Content        | Scope                                                                                                                                                                                          |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Groups         | The groups of the exported models: code, name, order                                                                                                                                           |
| Models         | Code, name, group, icon, description, status                                                                                                                                                   |
| Fields         | Non-deprecated fields: field code, name, type, required, options and display values, referenced model, validation rules and default value, owner, in-list, sort, help text, indexed, sensitive |
| Unique rules   | Rule name and field set                                                                                                                                                                        |
| Detail layouts | Only for models whose layout was configured by hand; omitted otherwise                                                                                                                         |
| Relation types | Relation types whose source and target are both within the export (or "Any model"): code, name, endpoints, forward and backward names, cardinality, retire policy, description                 |

Not in the file: identifiers (IDs), creation and update times, resource and relation counts, the "Built-in" tag, deprecated fields, plus the environment dictionary, data scope and resource instances. The file's `version` is 1.

### Import {#schema-import}

1. On the "Models" tab click "Import definitions" and choose the exported JSON file. The "Import model definitions" permission is required.
2. The platform validates the file as a whole, then matches it against the current environment and presents a change plan listing, for every object, whether it is created, updated, unchanged, a conflict or skipped, along with the updated properties and the conflict reasons. Nothing is written yet.
3. After reviewing the plan, click "Confirm import". Conflicts and skipped items are not written and do not block the rest.

Matching is by code, with these rules:

| Object         | Missing in this environment | Already present                                                                                                                                                                                               |
| -------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Groups         | Created                     | Unchanged: name and order are not overwritten by the file                                                                                                                                                     |
| Models         | Created                     | Name, group, icon, description or status updated when different                                                                                                                                               |
| Fields         | Created                     | A different field type, or a different referenced model on a resource-reference field, is a "Conflict" and skipped; fields already deprecated here are "Skipped"; other properties are updated when different |
| Unique rules   | Created                     | Matched by field set: renamed when the field set matches but the name differs; a rule name already taken by a rule with a different field set is a "Conflict"                                                 |
| Relation types | Created                     | A different source, target or cardinality is a "Conflict" and skipped; name, forward or backward names, retire policy or description updated when different                                                   |
| Detail layouts | Written from the file       | Replaced wholesale when the file carries a different layout; models without a layout in the file keep the current environment's layout                                                                        |

The write order is groups, models, fields, unique rules, relation types, detail layouts, so models in the file can reference each other and relation type endpoints can be models the file adds. Import never deletes or deprecates anything: models, fields, rules and relation types present here but absent from the file are all kept.

When the whole-file validation fails, nothing is imported. Common causes: `version` is not 1, a code violates the rules, a group or referenced model is neither in the file nor in this environment, a unique rule references a nonexistent field, a dropdown has no options, or a default value violates the field's type or rules.

> [!WARNING]
> After you confirm, items are written one by one with no transaction between them. When one fails, the import stops in place: items before it are already in effect and marked "Written" in the result; it and the ones after were not run, with the failure reason shown in that item's "Note". Fix the cause and import again to continue; items already in effect come out as "Unchanged".

Import runs the same validations as manual actions, and every creation and update of groups, models, fields, unique rules and relation types is recorded in the [Change Records](system-config.md#event) of the Audit center. Models and groups created by import are custom and never carry the "Built-in" tag.

The file can be edited in a text editor after export — to drop models you do not want to import, or to change names and descriptions — as long as the original structure and key names are kept: unknown keys or wrongly typed values make the whole import refused. Do not invent content the file does not have.

## Environment dictionary {#envs}

Resources, sync sources and Kubernetes clusters all have an "Environment" field, and data scope matches it verbatim, so one environment must always be spelled the same way. The "Environments" tab maintains an environment dictionary; every "Environment" input takes its options from here.

| Column    | Meaning                                                                                                                                               |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Code"    | The value written into the resource's "Environment" field; case-sensitive, immutable after creation. No whitespace, at most 32 characters             |
| "Name"    | Display name, at most 64 characters                                                                                                                   |
| "Order"   | Options are listed in ascending order; default 500                                                                                                    |
| "Enabled" | Turned off, it no longer appears among the options and cannot be chosen in strict mode either; resources already using the environment are unaffected |
| "Usage"   | Counts of resources, sync sources and clusters using it                                                                                               |

| Action | Permission required | Description                                                                                                                |
| ------ | ------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Add    | "Create model"      | Click "Add environment" and fill in the code, name and order                                                               |
| Edit   | "Edit model"        | Change the name and order, or use the "Enabled" switch to disable and enable                                               |
| Delete | "Delete model"      | An environment still used by resources, sync sources or clusters cannot be deleted; move them to another environment first |

Changes to the dictionary are all recorded in the [Change Records](system-config.md#event) of the Audit center with the object type "Environment".

Two modes:

- The default is the candidate mode: inputs can pick a dictionary entry or type an identifier outside it.
- After an operator sets `cmdb.env_strict` to `true` in the core configuration file, strict mode begins: when creating, editing, importing or batch-editing resources, and when creating or editing sync sources, the "Environment" can only be chosen from enabled entries, and values outside the dictionary are refused. Cluster environments are not restricted. Hover the yellow question-mark icon at the top left of the "Environments" tab list to see which mode is active. Before turning strict mode on, add every environment identifier in use to the dictionary; on upgrade, existing identifiers are backfilled automatically, and a fresh installation presets `prod`, `pre`, `test` and `dev`.

## Data scope {#scopes}

Data scope is the second gate beyond permissions: a resource must fall within the "model × environment" scope of one of a user's enabled roles before the user can see and act on it.

It is configured per role on the "Data scope" tab of [Models](/cmdb/model), requiring the "Configure data scope" permission:

1. Click "Edit" on the role's row.
2. Under "Visible models" pick the models this role can see; empty means unlimited.
3. Under "Visible environments" pick environments from the [environment dictionary](#envs), or type an identifier outside it and press Enter to add; empty means unlimited. Each identifier is at most 32 characters, up to 100.
4. Save.

The role's two columns in the table show three states:

| Display                         | Meaning                                                                |
| ------------------------------- | ---------------------------------------------------------------------- |
| "Not configured (sees nothing)" | The role has never been given a scope and contributes no visible range |
| "Unlimited"                     | The item was saved empty; no restriction                               |
| Specific models or environments | Only the listed ones are visible                                       |

A few rules:

- Users whose roles are all "Not configured" see no resources.
- With several roles, a resource visible within any one role's scope is visible. Model and environment must fall within the same role: a user with role A "hosts × test" and role B "databases × production" cannot see hosts in production.
- Resources without an environment are visible only to roles whose "Visible environments" is "Unlimited".
- Super administrators are never restricted.
- To turn a role back into seeing nothing, use "Revoke scope" in the edit dialog. Clearing both items and saving yields "Unlimited" — the exact opposite.

Data scope applies to all of these: the resource list, global search, the relations and topology of the resource detail, import and export, batch operations, statistics, the change records of resources, and the model relation graph. Acting on resources outside the scope is refused.

Environments are matched verbatim against the resource's "Environment" field, so keep the spelling consistent when entering resources and configuring sync sources. Use the [environment dictionary](#envs) to unify the options, and turn on strict mode when needed.

## FAQ {#faq}

### The model cannot be deleted {#faq-delete-model}

Built-in models cannot be deleted. A custom model must satisfy all of the following:

1. No resources. Delete all of this model's resources in [Instances](/cmdb/ci).
2. None in the recycle bin either. Resources there are not cleaned up automatically; when some remain, the message shows `deleted resources are still in the recycle bin`. Restore them in the recycle bin of [Instances](/cmdb/ci) and deal with them separately, or delete them permanently, see [Delete and the recycle bin](cmdb-ci.md#recycle). Permanent deletion requires the "Permanently delete resource" permission.
3. No relation type uses it as source or target. Delete those relation types on the "Relation types" tab.
4. No other model's "Resource reference" field references it. Deprecate those fields in those models.

When you simply stop using it, disable it instead: a disabled model no longer appears in Instances and takes no new resources.

### A newly created field landed under "Others" in the resource detail {#faq-other-group}

The model already has a configured detail layout and the new field was given no group — or you lack the permission to configure the layout. Add the field to a fitting attribute group in "Detail layout".

### The unique rule cannot be saved {#faq-unique-conflict}

Existing resources already repeat on this set of fields. Following the duplicates listed in the message, edit or delete them in [Instances](/cmdb/ci), then save the rule again.

### A field cannot be deprecated or made sensitive {#faq-field-in-use}

The field is still part of a unique rule; the message names the rule. Remove it from the rule on the "Uniqueness" tab, or delete the rule, then come back.
