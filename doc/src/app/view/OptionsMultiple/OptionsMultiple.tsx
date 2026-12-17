/**
 * This file has been automatically generated with:
 * npm run generate
 * 
 * Please do not modify it manually.
 */
import React from "react"
import ViewDocumentation from "@/view/ViewDocumentation"
import ViewDemo from "@/view/ViewDemo"
import DemoDefault from "./demo/Default"

export default function OptionsMultipleDocumentation() {
    return <ViewDocumentation title='import { ViewOptionsMultiple } from "@tolokoban/ui"'>
        <ViewDemo
            description={"# Default usage\n"}
            // eslint-disable-next-line no-template-curly-in-string
            example={"import React from \"react\";\nimport {\n  ViewOptionsMultiple,\n  IconBook,\n  IconBug,\n  IconCurve,\n  IconCut,\n  IconDelete,\n  ViewPanel,\n  GenericIconProps,\n} from \"@tolokoban/ui\";\n\nconst ICONS: Record<string, React.FC<GenericIconProps>> = {\n  Book: IconBook,\n  Bug: IconBug,\n  Curve: IconCurve,\n  Cut: IconCut,\n  Delete: IconDelete,\n};\n\nexport default function Demo() {\n  const [values, setValues] = React.useState<string[]>([]);\n  return (\n    <div>\n      <ViewPanel display=\"flex\" alignItems=\"flex-end\" gap=\"M\">\n        <ViewOptionsMultiple value={values} onChange={setValues} label=\"Special icons styles:\">\n          {Object.keys(ICONS).map((key) => {\n            const Icon = ICONS[key];\n            return <Icon key={key} />;\n          })}\n        </ViewOptionsMultiple>\n        <ViewOptionsMultiple\n          value={values}\n          onChange={setValues}\n          label=\"Special icons styles:\"\n          variant=\"chips\"\n        >\n          {Object.keys(ICONS).map((key) => {\n            const Icon = ICONS[key];\n            return <Icon key={key} />;\n          })}\n        </ViewOptionsMultiple>\n      </ViewPanel>\n      <ViewPanel display=\"flex\" justifyContent=\"space-around\" padding=\"XL\" fontSize=\"500%\">\n        {Object.keys(ICONS).map((key) => {\n          const Icon = ICONS[key];\n          return <Icon key={key} type={values.includes(key) ? \"bold\" : \"filled\"} />;\n        })}\n      </ViewPanel>\n      <ViewPanel display=\"flex\" justifyContent=\"space-around\" padding=\"XL\" fontSize=\"500%\">\n        {Object.keys(ICONS).map((key) => {\n          const Icon = ICONS[key];\n          return <Icon key={key} type={values.includes(key) ? \"dual\" : \"filled\"} />;\n        })}\n      </ViewPanel>\n    </div>\n  );\n}\n"}
        >
            <DemoDefault />
        </ViewDemo>
    </ViewDocumentation>
}