// What the libraries declare, by name: every global class and interface with
// its public methods and everything else it declares (attributes, constants,
// types, aliases).

import { abaplint } from './abap.mjs';

const lower = (s) => s.toLowerCase();

// Types and structured constants and attributes (BEGIN OF), which the
// information of abaplint does not list.
function declaredTypes(obj) {
  const result = [];
  for (const file of obj.getABAPFiles()) {
    for (const statement of file.getStatements()) {
      const s = statement.get();
      // the definition part only - not the locals of a method
      if (s instanceof abaplint.Statements.ClassImplementation) break;
      if (s instanceof abaplint.Statements.Type || s instanceof abaplint.Statements.TypeBegin
          || s instanceof abaplint.Statements.TypeEnumBegin || s instanceof abaplint.Statements.TypeEnum
          || s instanceof abaplint.Statements.ConstantBegin || s instanceof abaplint.Statements.DataBegin
          || s instanceof abaplint.Statements.ClassDataBegin) {
        const name = statement.findFirstExpression(abaplint.Expressions.NamespaceSimpleName)
          ?? statement.findFirstExpression(abaplint.Expressions.DefinitionName);
        if (name) result.push(lower(name.getFirstToken().getStr()));
      }
    }
  }
  return result;
}

export function nameIndex(reg) {
  const index = new Map();
  for (const obj of reg.getObjects()) {
    if (reg.isDependency(obj) || !obj.getName().toLowerCase().startsWith('zabaputil_')) continue;
    const type = obj.getType();
    if (type !== 'CLAS' && type !== 'INTF') continue;
    const name = lower(obj.getName());
    const entry = { type, publicMethods: new Set(), methods: new Set(), members: new Set(declaredTypes(obj)), interfaces: [], aliases: new Set() };
    const info = type === 'CLAS' ? obj.getClassDefinition() : obj.getABAPFiles()[0]?.getInfo().listInterfaceDefinitions()[0];
    if (!info) continue;
    for (const m of info.methods ?? []) {
      entry.members.add(lower(m.name));
      entry.methods.add(lower(m.name));
      if (type === 'INTF' || m.visibility === abaplint.Visibility.Public) entry.publicMethods.add(lower(m.name));
    }
    for (const a of info.attributes ?? []) entry.members.add(lower(a.name));
    for (const c of info.constants ?? []) entry.members.add(lower(c.name));
    for (const a of info.aliases ?? []) { entry.members.add(lower(a.name)); entry.aliases.add(lower(a.name)); }
    for (const i of info.interfaces ?? []) entry.interfaces.push(lower(i.name));
    index.set(name, entry);
  }
  return index;
}

// Why a reference such as cls=>member, cls->member, intf~member or
// cls=>intf~member does not exist - or undefined when it does.
export function unknownName(index, cls, member, sub) {
  const entry = index.get(lower(cls));
  if (!entry) return `${cls} does not exist`;
  if (!member) return undefined;
  const m = lower(member);
  if (sub) {
    if (!entry.interfaces.includes(m) && m !== lower(cls)) return `${cls} does not implement ${member}`;
    return unknownName(index, member, sub);
  }
  if (entry.methods.has(m) && !entry.publicMethods.has(m)) return `${member} of ${cls} is not public`;
  if (entry.members.has(m)) return undefined;
  return `${cls} has no ${member}`;
}
