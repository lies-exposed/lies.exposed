import { type Event } from "@liexp/io/lib/http/Events/index.js";
import { type Keyword } from "@liexp/io/lib/http/Keyword.js";
import { toColor } from "@liexp/shared/lib/utils/colors.js";
import { EditForm } from "@liexp/ui/lib/components/admin/common/EditForm.js";
import { ColorInput } from "@liexp/ui/lib/components/admin/common/inputs/ColorInput.js";
import { KeywordTGPostButton } from "@liexp/ui/lib/components/admin/keywords/button/KeywordTGPostButton.js";
import ReferenceManyLinkField from "@liexp/ui/lib/components/admin/links/ReferenceManyLinkField.js";
import { ReferenceManyMediaField } from "@liexp/ui/lib/components/admin/media/ReferenceManyMediaField.js";
import {
  Create,
  Datagrid,
  DateField,
  FormTab,
  FunctionField,
  List,
  SimpleForm,
  TabbedForm,
  TextField,
  TextInput,
  useRecordContext,
  type CreateProps,
  type ListProps,
} from "@liexp/ui/lib/components/admin/react-admin.js";
import { Stack } from "@liexp/ui/lib/components/mui/index.js";
import { getBorderLeftStyle } from "@liexp/ui/lib/utils/style.utils.js";
import type * as React from "react";

const RESOURCE = "keywords";

const keywordsFilter = [
  <TextInput key="search" label="Search" source="q" alwaysOn />,
];

export const KeywordList: React.FC<ListProps> = (props) => (
  <List {...props} resource={RESOURCE} filters={keywordsFilter} perPage={25}>
    <Datagrid rowClick="edit" rowSx={(r) => getBorderLeftStyle(r.color)}>
      <TextField source="tag" />
      <FunctionField
        source="socialPosts"
        render={(k: Keyword) => {
          return (k.socialPosts ?? []).length;
        }}
      />
      <DateField source="updatedAt" />
      <DateField source="createdAt" />
    </Datagrid>
  </List>
);

const EditTitle: React.FC = () => {
  const record = useRecordContext();

  return <span>Keyword {record?.title}</span>;
};

export const KeywordEdit: React.FC = () => {
  return (
    <EditForm
      title={<EditTitle />}
      actions={
        <Stack>
          <KeywordTGPostButton />
        </Stack>
      }
      transform={({
        newEvents,
        ...r
      }: Keyword & { newEvents: Event[]; events: Event[] }) => {
        return {
          ...r,
          color: toColor(r.color as string),
          events: ((r.events as unknown[]) ?? []).concat(newEvents ?? []),
        };
      }}
      preview={null}
    >
      <TabbedForm>
        <FormTab label="general">
          <TextInput source="tag" />
          <ColorInput source="color" />
        </FormTab>
        <FormTab label="media">
          <ReferenceManyMediaField source="id" target="keywords[]" />
        </FormTab>
        <FormTab label="links">
          <ReferenceManyLinkField source="id" target="keywords[]" />
        </FormTab>
      </TabbedForm>
    </EditForm>
  );
};

export const KeywordCreate: React.FC<CreateProps> = (props) => {
  return (
    <Create
      title="Create a Keyword"
      {...props}
      transform={(r: Keyword) => ({
        ...r,
        color: r.color.replace("#", ""),
      })}
    >
      <SimpleForm>
        <TextInput source="tag" type="string" />
        <ColorInput source="color" />
      </SimpleForm>
    </Create>
  );
};
