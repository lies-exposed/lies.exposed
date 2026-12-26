import { GetAuthProvider } from "@liexp/ui/lib/client/api.js";
import {
  ActorIcon,
  AreaIcon,
  BookEventIcon,
  DeathEventIcon,
  DocumentaryEventIcon,
  GraphIcon,
  GroupIcon,
  HashtagIcon,
  LinkIcon,
  NationIcon,
  PatentEventIcon,
  QuoteEventIcon,
  ScientificStudyEventIcon,
  SocialPostIcon,
  TransactionEventIcon,
  UncategorizedEventIcon,
  UserIcon,
} from "@liexp/ui/lib/components/Common/Icons/index.js";
import { VersionDisplay } from "@liexp/ui/lib/components/VersionDisplay.js";
import {
  Admin,
  CheckForApplicationUpdate,
  CustomRoutes,
  Layout,
  Login,
  Menu,
  Resource,
  type LayoutProps,
  type MenuProps,
} from "@liexp/ui/lib/components/admin/react-admin.js";
import {
  Assignment as AssignmentIcon,
  GroupsIcon,
  LightbulbIcon,
  PermMedia as PermMediaIcon,
  PostAdd as PostAddIcon,
  QueueIcon,
  SettingsIcon,
} from "@liexp/ui/lib/components/mui/icons.js";
import { Box } from "@liexp/ui/lib/components/mui/index.js";
import { useThemeMode } from "@liexp/ui/lib/context/ThemeContext.js";
import { useDataProvider } from "@liexp/ui/lib/hooks/useDataProvider.js";
import { i18nProvider } from "@liexp/ui/lib/i18n/i18n.provider.js";
import React, { useState } from "react";
import { Route } from "react-router";
import { ChatPanelContext } from "./components/ChatPanelContext.js";
import { CustomAppBar } from "./components/CustomAppBar.js";
import { LayoutError } from "./components/LayoutError.js";
import {
  AssistantChat,
  AssistantChatPanel,
} from "./components/chat/AssistantChat.js";
import { lazyWithChunkRetry } from "./components/lazyWithChunkRetry.js";
import { createAdminThemeOptions } from "./theme.js";

// All lazy-loaded pages go through lazyWithChunkRetry (HOM-2028) so a stale
// chunk after a deployment triggers a one-time reload instead of a hard error.

// Lazy loaded UI components
const SocialPostEdit = lazyWithChunkRetry(() =>
  import("@liexp/ui/lib/components/admin/SocialPost/SocialPostEdit.js").then(
    (m) => ({ default: m.SocialPostEdit }),
  ),
);

const EventSuggestionEdit = lazyWithChunkRetry(() =>
  import("@liexp/ui/lib/components/admin/events/suggestions/AdminEventSuggestion.js").then(
    (m) => ({ default: m.EventSuggestionEdit }),
  ),
);

const EventSuggestionList = lazyWithChunkRetry(() =>
  import("@liexp/ui/lib/components/admin/events/suggestions/AdminEventSuggestion.js").then(
    (m) => ({ default: m.EventSuggestionList }),
  ),
);

const LinkCreate = lazyWithChunkRetry(() =>
  import("@liexp/ui/lib/components/admin/links/AdminLinks.js").then((m) => ({
    default: m.LinkCreate,
  })),
);

const LinkList = lazyWithChunkRetry(() =>
  import("@liexp/ui/lib/components/admin/links/AdminLinks.js").then((m) => ({
    default: m.LinkList,
  })),
);

const LinkEdit = lazyWithChunkRetry(() =>
  import("@liexp/ui/lib/components/admin/links/LinkEdit.js").then((m) => ({
    default: m.LinkEdit,
  })),
);

const MediaCreate = lazyWithChunkRetry(() =>
  import("@liexp/ui/lib/components/admin/media/index.js").then((m) => ({
    default: m.MediaCreate,
  })),
);

const MediaCreateMany = lazyWithChunkRetry(() =>
  import("@liexp/ui/lib/components/admin/media/index.js").then((m) => ({
    default: m.MediaCreateMany,
  })),
);

const MediaEdit = lazyWithChunkRetry(() =>
  import("@liexp/ui/lib/components/admin/media/index.js").then((m) => ({
    default: m.MediaEdit,
  })),
);

const MediaList = lazyWithChunkRetry(() =>
  import("@liexp/ui/lib/components/admin/media/index.js").then((m) => ({
    default: m.MediaList,
  })),
);

const StoryCreate = lazyWithChunkRetry(() =>
  import("@liexp/ui/lib/components/admin/stories/AdminStories.js").then(
    (m) => ({ default: m.StoryCreate }),
  ),
);

const StoryEdit = lazyWithChunkRetry(() =>
  import("@liexp/ui/lib/components/admin/stories/AdminStories.js").then(
    (m) => ({ default: m.StoryEdit }),
  ),
);

const StoryList = lazyWithChunkRetry(() =>
  import("@liexp/ui/lib/components/admin/stories/AdminStories.js").then(
    (m) => ({ default: m.StoryList }),
  ),
);

const UserEdit = lazyWithChunkRetry(() =>
  import("@liexp/ui/lib/components/admin/user/UserEdit.js").then((m) => ({
    default: m.UserEdit,
  })),
);

const AreaCreate = lazyWithChunkRetry(
  () => import("./pages/areas/AreaCreate.js"),
);

const AreaEdit = lazyWithChunkRetry(() => import("./pages/areas/AreaEdit.js"));

const AreaList = lazyWithChunkRetry(() => import("./pages/areas/AreaList.js"));

const EventEdit = lazyWithChunkRetry(
  () => import("./pages/events/EventEdit.js"),
);

const EventList = lazyWithChunkRetry(
  () => import("./pages/events/EventList.js"),
);

const GraphCreate = lazyWithChunkRetry(
  () => import("./pages/graphs/GraphCreate.js"),
);

const GraphEdit = lazyWithChunkRetry(
  () => import("./pages/graphs/GraphEdit.js"),
);

const GraphList = lazyWithChunkRetry(
  () => import("./pages/graphs/GraphList.js"),
);

const GroupMemberCreate = lazyWithChunkRetry(() =>
  import("./pages/AdminGroupMember.js").then((m) => ({
    default: m.GroupMemberCreate,
  })),
);

const GroupMemberEdit = lazyWithChunkRetry(() =>
  import("./pages/AdminGroupMember.js").then((m) => ({
    default: m.GroupMemberEdit,
  })),
);

const GroupMemberList = lazyWithChunkRetry(() =>
  import("./pages/AdminGroupMember.js").then((m) => ({
    default: m.GroupMemberList,
  })),
);

const ActorRelationCreate = lazyWithChunkRetry(() =>
  import("./pages/AdminActorRelation.js").then((m) => ({
    default: m.ActorRelationCreate,
  })),
);

const ActorRelationEdit = lazyWithChunkRetry(() =>
  import("./pages/AdminActorRelation.js").then((m) => ({
    default: m.ActorRelationEdit,
  })),
);

const ActorRelationList = lazyWithChunkRetry(() =>
  import("./pages/AdminActorRelation.js").then((m) => ({
    default: m.ActorRelationList,
  })),
);

const GroupCreate = lazyWithChunkRetry(() =>
  import("./pages/AdminGroups.js").then((m) => ({ default: m.GroupCreate })),
);

const GroupEdit = lazyWithChunkRetry(() =>
  import("./pages/AdminGroups.js").then((m) => ({ default: m.GroupEdit })),
);

const GroupList = lazyWithChunkRetry(() =>
  import("./pages/AdminGroups.js").then((m) => ({ default: m.GroupList })),
);

const KeywordCreate = lazyWithChunkRetry(() =>
  import("./pages/AdminKeyword.js").then((m) => ({
    default: m.KeywordCreate,
  })),
);

const KeywordEdit = lazyWithChunkRetry(() =>
  import("./pages/AdminKeyword.js").then((m) => ({ default: m.KeywordEdit })),
);

const KeywordList = lazyWithChunkRetry(() =>
  import("./pages/AdminKeyword.js").then((m) => ({ default: m.KeywordList })),
);

const QueueCreate = lazyWithChunkRetry(() =>
  import("./pages/AdminQueue.js").then((m) => ({ default: m.QueueCreate })),
);

const QueueEdit = lazyWithChunkRetry(() =>
  import("./pages/AdminQueue.js").then((m) => ({ default: m.QueueEdit })),
);

const QueueList = lazyWithChunkRetry(() =>
  import("./pages/AdminQueue.js").then((m) => ({ default: m.QueueList })),
);

const SettingCreate = lazyWithChunkRetry(() =>
  import("./pages/AdminSetting.js").then((m) => ({
    default: m.SettingCreate,
  })),
);

const SettingEdit = lazyWithChunkRetry(() =>
  import("./pages/AdminSetting.js").then((m) => ({ default: m.SettingEdit })),
);

const SettingList = lazyWithChunkRetry(() =>
  import("./pages/AdminSetting.js").then((m) => ({ default: m.SettingList })),
);

const SocialPostCreate = lazyWithChunkRetry(() =>
  import("./pages/AdminSocialPost.js").then((m) => ({
    default: m.SocialPostCreate,
  })),
);

const SocialPostList = lazyWithChunkRetry(() =>
  import("./pages/AdminSocialPost.js").then((m) => ({
    default: m.SocialPostList,
  })),
);

const UserCreate = lazyWithChunkRetry(() =>
  import("./pages/AdminUsers.js").then((m) => ({ default: m.UserCreate })),
);

const UserList = lazyWithChunkRetry(() =>
  import("./pages/AdminUsers.js").then((m) => ({ default: m.UserList })),
);

const PageCreate = lazyWithChunkRetry(() =>
  import("./pages/Pages.js").then((m) => ({ default: m.PageCreate })),
);

const PageEdit = lazyWithChunkRetry(() =>
  import("./pages/Pages.js").then((m) => ({ default: m.PageEdit })),
);

const PageList = lazyWithChunkRetry(() =>
  import("./pages/Pages.js").then((m) => ({ default: m.PageList })),
);

const AdminStats = lazyWithChunkRetry(() =>
  import("./pages/dashboard/AdminStats.js").then((m) => ({
    default: m.AdminStats,
  })),
);
const DocumentaryCreate = lazyWithChunkRetry(() =>
  import("./pages/events/documentary/AdminDocumentaryEvent.js").then((m) => ({
    default: m.DocumentaryCreate,
  })),
);

const DocumentaryEdit = lazyWithChunkRetry(() =>
  import("./pages/events/documentary/AdminDocumentaryEvent.js").then((m) => ({
    default: m.DocumentaryEdit,
  })),
);

const DocumentaryList = lazyWithChunkRetry(() =>
  import("./pages/events/documentary/AdminDocumentaryEvent.js").then((m) => ({
    default: m.DocumentaryList,
  })),
);

const QuoteCreate = lazyWithChunkRetry(() =>
  import("./pages/events/quote/AdminQuoteEvent.js").then((m) => ({
    default: m.QuoteCreate,
  })),
);

const QuoteEdit = lazyWithChunkRetry(() =>
  import("./pages/events/quote/AdminQuoteEvent.js").then((m) => ({
    default: m.QuoteEdit,
  })),
);

const QuoteList = lazyWithChunkRetry(() =>
  import("./pages/events/quote/AdminQuoteEvent.js").then((m) => ({
    default: m.QuoteList,
  })),
);

const ScientificStudyCreate = lazyWithChunkRetry(() =>
  import("./pages/events/scientificStudy/AdminScientificStudyEvent.js").then(
    (m) => ({ default: m.ScientificStudyCreate }),
  ),
);

const ScientificStudyEdit = lazyWithChunkRetry(() =>
  import("./pages/events/scientificStudy/AdminScientificStudyEvent.js").then(
    (m) => ({ default: m.ScientificStudyEdit }),
  ),
);

const TransactionCreate = lazyWithChunkRetry(() =>
  import("./pages/events/transaction/AdminTransactionEvent.js").then((m) => ({
    default: m.TransactionCreate,
  })),
);

const TransactionEdit = lazyWithChunkRetry(() =>
  import("./pages/events/transaction/AdminTransactionEvent.js").then((m) => ({
    default: m.TransactionEdit,
  })),
);

const TransactionList = lazyWithChunkRetry(() =>
  import("./pages/events/transaction/AdminTransactionEvent.js").then((m) => ({
    default: m.TransactionList,
  })),
);
const ActorList = lazyWithChunkRetry(
  () => import("./pages/actors/ActorList.js"),
);
const ActorCreate = lazyWithChunkRetry(
  () => import("./pages/actors/ActorCreate.js"),
);
const ActorEdit = lazyWithChunkRetry(
  () => import("./pages/actors/ActorEdit.js"),
);

const BookCreate = lazyWithChunkRetry(
  () => import("./pages/events/book/BookCreate.js"),
);
const BookEdit = lazyWithChunkRetry(
  () => import("./pages/events/book/BookEdit.js"),
);
const BookList = lazyWithChunkRetry(
  () => import("./pages/events/book/BookList.js"),
);

const DeathCreate = lazyWithChunkRetry(
  () => import("./pages/events/death/DeathCreate.js"),
);
const DeathEdit = lazyWithChunkRetry(
  () => import("./pages/events/death/DeathEdit.js"),
);
const DeathList = lazyWithChunkRetry(
  () => import("./pages/events/death/DeathList.js"),
);

const PatentList = lazyWithChunkRetry(
  () => import("./pages/events/patent/PatentList.js"),
);
const PatentCreate = lazyWithChunkRetry(
  () => import("./pages/events/patent/PatentCreate.js"),
);
const PatentEdit = lazyWithChunkRetry(
  () => import("./pages/events/patent/PatentEdit.js"),
);

const NationList = lazyWithChunkRetry(() =>
  import("@liexp/ui/lib/components/admin/nations/AdminNations.js").then(
    (m) => ({ default: m.NationList }),
  ),
);

const NationEdit = lazyWithChunkRetry(() =>
  import("@liexp/ui/lib/components/admin/nations/AdminNations.js").then(
    (m) => ({ default: m.NationEdit }),
  ),
);

const NationCreate = lazyWithChunkRetry(() =>
  import("@liexp/ui/lib/components/admin/nations/AdminNations.js").then(
    (m) => ({ default: m.NationCreate }),
  ),
);

const ScientificStudiesList = lazyWithChunkRetry(() =>
  import("./pages/events/scientificStudy/AdminScientificStudyEvent.js").then(
    (m) => ({ default: m.ScientificStudiesList }),
  ),
);

const UncategorizedEventCreate = lazyWithChunkRetry(
  () => import("./pages/events/AdminUncategorizedEvent.js"),
);

const MyMenu: React.FC<MenuProps> = () => (
  <Menu>
    <Menu.DashboardItem />
    <Menu.ResourceItems />
    <Box sx={{ mt: "auto", p: 2, borderTop: 1, borderColor: "divider" }}>
      <VersionDisplay style={{ fontSize: 11 }} />
    </Box>
  </Menu>
);
const MyLayout: React.FC<LayoutProps> = ({ children, ...props }) => {
  const { chatOpen, onToggleChat } = React.useContext(ChatPanelContext) ?? {
    chatOpen: false,
    onToggleChat: () => {},
  };

  const ChatPanel = AssistantChatPanel;

  return (
    <Layout {...props} menu={MyMenu} appBar={CustomAppBar} error={LayoutError}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          height: "100%",
          overflow: "hidden",
        }}
      >
        {/* Main content area */}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            overflow: "auto",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {children}
          <CheckForApplicationUpdate />
        </Box>

        {/* Collapsible right panel slot */}
        <Box
          sx={{
            width: chatOpen ? 420 : 0,
            minWidth: chatOpen ? 420 : 0,
            maxWidth: 420,
            overflow: "hidden",
            flexShrink: 0,
            transition: "width 0.3s ease-in-out, min-width 0.3s ease-in-out",
          }}
        >
          <ChatPanel chatOpen={chatOpen} onToggleChat={onToggleChat} />
        </Box>
      </Box>
    </Layout>
  );
};

const AdminPage: React.FC = () => {
  const { resolvedMode } = useThemeMode();
  const dataProvider = useDataProvider();
  const authProvider = GetAuthProvider(dataProvider);
  const theme = createAdminThemeOptions(resolvedMode);
  const [chatOpen, setChatOpen] = useState(false);

  const chatPanelContextValue = React.useMemo<
    React.ComponentProps<typeof ChatPanelContext.Provider>["value"]
  >(
    () => ({
      chatOpen,
      onToggleChat: () => setChatOpen((prev) => !prev),
    }),
    [chatOpen],
  );

  return (
    <ChatPanelContext.Provider value={chatPanelContextValue}>
      <Admin
        dataProvider={dataProvider}
        authProvider={authProvider}
        i18nProvider={i18nProvider}
        loginPage={Login}
        theme={theme}
        layout={MyLayout}
      >
        <Resource
          name="pages"
          edit={PageEdit}
          list={PageList}
          create={PageCreate}
          icon={PostAddIcon}
        />

        <Resource
          name="stories"
          list={StoryList}
          edit={StoryEdit}
          create={StoryCreate}
          icon={AssignmentIcon}
        />

        <Resource
          name="media"
          list={MediaList}
          edit={MediaEdit}
          create={MediaCreate}
          icon={PermMediaIcon}
        >
          <Route path="multiple" element={<MediaCreateMany />} />
        </Resource>

        <Resource
          name="links"
          list={LinkList}
          edit={LinkEdit}
          create={LinkCreate}
          icon={LinkIcon}
        />

        <Resource
          name="actors"
          list={ActorList}
          edit={ActorEdit}
          create={ActorCreate}
          icon={ActorIcon}
        />
        <Resource
          name="groups"
          list={GroupList}
          edit={GroupEdit}
          create={GroupCreate}
          icon={GroupIcon}
        />
        <Resource
          name="groups-members"
          list={GroupMemberList}
          create={GroupMemberCreate}
          edit={GroupMemberEdit}
          icon={GroupsIcon}
        />
        <Resource
          name="actor-relations"
          list={ActorRelationList}
          create={ActorRelationCreate}
          edit={ActorRelationEdit}
          icon={GroupsIcon}
        />
        <Resource
          name="areas"
          list={AreaList}
          create={AreaCreate}
          edit={AreaEdit}
          icon={AreaIcon}
        />
        <Resource
          name="graphs"
          list={GraphList}
          edit={GraphEdit}
          create={GraphCreate}
          icon={GraphIcon}
        />

        <Resource
          name="events/suggestions"
          list={EventSuggestionList}
          edit={EventSuggestionEdit}
          icon={LightbulbIcon}
        />

        <Resource
          name="events"
          list={EventList}
          edit={EventEdit}
          create={UncategorizedEventCreate}
          icon={UncategorizedEventIcon}
        />

        <Resource
          name="books"
          list={BookList}
          edit={BookEdit}
          create={BookCreate}
          icon={BookEventIcon}
        />

        <Resource
          name="deaths"
          list={DeathList}
          edit={DeathEdit}
          create={DeathCreate}
          icon={DeathEventIcon}
        />

        <Resource
          name="scientific-studies"
          list={ScientificStudiesList}
          edit={ScientificStudyEdit}
          create={ScientificStudyCreate}
          icon={ScientificStudyEventIcon}
        />
        <Resource
          name="patents"
          list={PatentList}
          edit={PatentEdit}
          create={PatentCreate}
          icon={PatentEventIcon}
        />
        <Resource
          name="documentaries"
          list={DocumentaryList}
          edit={DocumentaryEdit}
          create={DocumentaryCreate}
          icon={DocumentaryEventIcon}
        />

        <Resource
          name="quotes"
          list={QuoteList}
          edit={QuoteEdit}
          create={QuoteCreate}
          icon={QuoteEventIcon}
        />
        <Resource
          name="transactions"
          list={TransactionList}
          edit={TransactionEdit}
          create={TransactionCreate}
          icon={TransactionEventIcon}
        />
        <Resource
          name="keywords"
          list={KeywordList}
          edit={KeywordEdit}
          create={KeywordCreate}
          icon={HashtagIcon}
        />

        <Resource
          name={"social-posts"}
          list={SocialPostList}
          edit={SocialPostEdit}
          create={SocialPostCreate}
          icon={SocialPostIcon}
        />
        <Resource
          name="users"
          list={UserList}
          edit={UserEdit}
          create={UserCreate}
          icon={UserIcon}
        />
        <Resource
          name="settings"
          list={SettingList}
          edit={SettingEdit}
          create={SettingCreate}
          icon={SettingsIcon}
        />

        <Resource
          name="nations"
          list={NationList}
          edit={NationEdit}
          create={NationCreate}
          icon={NationIcon}
        />

        <Resource
          name="queues"
          list={QueueList}
          create={QueueCreate}
          icon={QueueIcon}
        />
        <CustomRoutes>
          <Route path="/" element={<AdminStats />} />
          <Route path="/assistant-chat" element={<AssistantChat />} />
          <Route path="/queues/:type/:resource/:id" element={<QueueEdit />} />
        </CustomRoutes>
      </Admin>
    </ChatPanelContext.Provider>
  );
};

export default AdminPage;
