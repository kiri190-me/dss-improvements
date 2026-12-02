/**
 * ============================================================================
 * 서비스와 그 메뉴 — **이 파일에 적어 둔다**
 * ============================================================================
 *
 * 개선요청 한 줄은 「어느 시스템의, 어느 화면 이야기인가」를 달고 다닌다. 그
 * 목록이 여기 있다.
 *
 * ── 🔴 왜 각 서비스에 물어보지 않나 (2026-09-17, 사용자 결정) ────────────
 * 실시간으로 물어보면 그 서비스가 멈춘 날 **개선요청 화면도 함께 멈춘다.**
 * 「A/S 가 느려요」를 적으러 들어왔는데 A/S 가 죽어서 메뉴가 안 나오는 것이
 * 정확히 그 상황이다. 그래서 여기로 넘어오는 것은 **글**이지 코드 의존이
 * 아니다 — 이 회사의 「업데이트 소식」(dss-auth/src/lib/release-notes.ts)이
 * 같은 방식이고, 같은 이유다.
 *
 * 값이 조금 낡을 수 있다는 것은 이 선택의 대가다. 메뉴 이름이 바뀌면 여기가
 * 옛 이름으로 남는다. 그 대가를 치르는 대신 얻는 것은 「저쪽이 어떤 상태든 이
 * 사이트는 돈다」이고, 개선요청에서는 그편이 맞다.
 *
 * ────────────────────────────────────────────────────────────────────────
 * ■ 늘리는 방법 — 새 서비스가 생기면 아래 배열에 **한 덩이**를 더한다
 * ────────────────────────────────────────────────────────────────────────
 *
 *   1. `key`  — 포털(dss-auth)에 등록한 **clientId 그대로**. 포털이 이미 그
 *               이름으로 그 시스템을 부르고 있어서, 새 이름을 지으면 같은
 *               것을 가리키는 이름이 둘이 된다. 포털에 없는 것(아래 `other`)
 *               만 예외이고, 그때는 주석에 왜 없는지 적는다.
 *   2. `label`— 포털 타일에 뜨는 이름과 같게. 사람이 두 화면에서 같은 글자를
 *               봐야 같은 것인 줄 안다.
 *   3. `menus`— 🔴 **그 저장소의 메뉴 정의를 읽어서** 옮겨 적는다. 지어내지
 *               않는다. 어디를 읽었는지는 각 덩이의 주석에 적어 두었다.
 *
 *   메뉴가 하나도 없는 서비스도 된다(`menus: []`). 그러면 화면의 메뉴 칸이
 *   비활성으로 열린다 — 메뉴는 원래 고르지 않아도 되는 값이다.
 *
 * ■ 메뉴 이름이 바뀌면 — `label` 만 고치고 `key` 는 그대로 둔다
 *
 *   저장된 것은 열쇠이지 이름이 아니다. 열쇠를 바꾸면 그 열쇠로 적혀 있던 옛
 *   글이 전부 「(없어진 메뉴)」가 된다.
 *
 * ■ 메뉴가 없어지면 — 줄을 지우면 된다. 옛 글은 남는다
 *
 *   DB 에는 CHECK 를 두지 않았다(schema.ts 의 improvement_requests 머리말).
 *   목록에서 사라진 열쇠를 가진 옛 글은 화면이 「(없어진 메뉴)」로 읽고, 새
 *   글은 검증이 막는다. **CHECK 를 두면** 메뉴 하나를 더할 때마다
 *   마이그레이션이 따라붙고, 메뉴 하나를 뺄 때는 그 열쇠를 가진 옛 글 때문에
 *   새 CHECK 를 걸 수조차 없다. 서비스도 같다.
 *
 * ■ 지금 빠져 있는 것과 그 이유
 *
 *   · **시너지 출석부**(synergy-attendance) — 포털에 등록된 사내 시스템이
 *     아니다(Vercel + Neon 으로 따로 돌고 통합 로그인을 쓰지 않는다). 사내
 *     시스템이 되면 그때 한 덩이를 더한다.
 *   · 그 밖에 이 회사 저장소가 아닌 도구(그룹웨어·메신저 등)는 `other` 로
 *     적는다. 서비스 목록은 「우리가 고칠 수 있는 것」의 목록이다.
 *
 * ────────────────────────────────────────────────────────────────────────
 * ■ 이 파일은 순수하다
 *
 *   DB 도 서버도 next 도 가져오지 않는다. 화면·서버 액션·검증·저장이 **같은
 *   목록**을 보게 하려고 따로 뺀 자리다 — 목록을 두 곳에 적으면 화면은 내놓는
 *   메뉴를 저장이 거절하는(또는 그 반대의) 날이 온다.
 * ============================================================================
 */

export type ServiceMenu = {
  /**
   * 저장되는 값. 그 서비스 **안에서만** 겹치지 않으면 된다 — DB 에는 서비스
   * 열쇠와 함께 담기므로, A/S 의 `users` 와 포털의 `adminUsers` 가 서로를
   * 신경 쓸 일이 없다.
   *
   * 🔴 **대메뉴도 같은 이름 공간을 쓴다**(아래 `isGroup`). 저쪽 저장소에서는
   * 구획(navGroups)과 항목(navItems)이 서로 다른 이름 공간이라 같은 글자를 써도
   * 됐지만, 여기서는 **한 배열**이라 둘이 섞인다. 그래서 겹치면 안 되고,
   * service-catalog.test.ts 의 「한 서비스 안의 메뉴 열쇠는 서로 겹치지 않는다」가
   * 그것을 막는다. (A/S 는 지금 안 겹친다 — 구획 쪽이 일부러 "settings" 대신
   * "systemSettings" 를 쓴다.)
   */
  key: string;
  /** 사람에게 보이는 이름. 그 시스템의 메뉴 이름표 그대로. */
  label: string;
  /**
   * 이 칸이 **대메뉴**(그 시스템 사이드바의 구획 머리)인가.
   *
   * ── 🔴 왜 `<optgroup>` 이 아닌가 (2026-09-18, 사용자 지시) ──────────────
   * 처음에는 구획을 `<optgroup label>` 로 그리려고 했다. 그런데 사용자가
   * 「그룹 제목도 선택할 수 있게」를 요구했고, `<optgroup>` 의 제목은 **HTML
   * 규격상 고를 수 없다.** 그래서 대메뉴도 보통 메뉴와 같은 한 줄(`<option>`)로
   * 그리고, **저장되는 열쇠를 가진다.**
   *
   * ── 🔴 열쇠를 다시 짓지 않았다 ────────────────────────────────────────
   * 아래 A/S 덩이의 대메뉴 열쇠는 RF_Service_System/src/lib/navigation.ts 의
   * `navGroups` key 그대로다. 이유는 메뉴 열쇠를 그대로 옮겨 적은 것과 같다 —
   * 저쪽 글을 이리로 옮길 때 대응표가 필요 없어야 하고, 그 표는 틀리면 조용히
   * 틀린다.
   */
  isGroup?: true;
  /**
   * 이 메뉴가 **든 대메뉴**의 key. 어느 구획에도 안 든 메뉴(A/S 의 대시보드·
   * 주간보고)와 대메뉴 자신은 없다.
   *
   * 🔴 화면은 이 값으로 한 단 **들여쓴다**. 그리고 같은 대메뉴에 든 메뉴들은
   * 배열에서 **연이어** 있어야 한다(시험이 단언한다) — 사이에 남이 끼면 선택칸에
   * 같은 구획이 두 토막으로 보인다.
   */
  groupKey?: string;
};

export type ServiceEntry = {
  /** 저장되는 값. 포털 clientId 그대로(파일 머리말의 '늘리는 방법'). */
  key: string;
  label: string;
  /** 그 서비스의 메뉴, 그 시스템의 차례대로. 비어 있어도 된다. */
  menus: readonly ServiceMenu[];
};

/**
 * 「어느 시스템도 아닌 일」의 열쇠.
 *
 * 이 사이트는 사내 시스템**과 일하는 방식**을 함께 받는다(README 첫 줄). 일하는
 * 방식에 대한 요청 — 「A/S 접수 절차를 줄이자」 같은 — 은 어느 시스템의 메뉴도
 * 아니라서, 서비스를 고르라고만 하면 적을 자리가 없다.
 *
 * 🔴 이 열쇠는 포털 clientId 가 아니다. 어떤 clientId 와도 겹치지 않는 낱말이어야
 * 한다(시험이 단언한다) — 포털의 clientId 는 전부 `dss-` 나 `rf-` 로 시작한다.
 */
export const OTHER_SERVICE_KEY = "other";

/**
 * 🔴 **이 목록이 전부다.** 여기 없는 서비스·메뉴 열쇠는 저장되지 않는다
 * (validation/improvement-request-input.ts 가 이 목록으로 판정하고, 저장
 * (mutations)이 트랜잭션 전에 같은 함수를 한 번 더 부른다).
 */
export const SERVICE_CATALOG: readonly ServiceEntry[] = [
  {
    // 포털 등록: `rf-service-system` (dss-auth/docs/주소.md 의 등록 예시).
    key: "rf-service-system",
    label: "DSS A/S 관리 시스템",
    /**
     * 🔴 열쇠와 이름을 **RF_Service_System/src/lib/navigation.ts 의 navItems 에서
     * 그대로** 옮겨 적었다(2026-09-17 기준). 차례도 그 저장소의 사이드바 차례다
     * (대시보드 → 주간보고 → navGroups 의 asOperations · techResources ·
     * poDomestic · admin · systemSettings).
     *
     * 🔴 **열쇠를 다시 짓지 않은 것이 요점이다.** A/S 시스템 안에도 같은 기능이
     * 있고(그쪽 improvement_requests.menu_key), 거기 쌓인 글 열 건을 나중에 이리로
     * 옮긴다. 그때 그 글의 menu_key 를 **그대로** 이 표의 menu_key 에 넣고 서비스만
     * `rf-service-system` 으로 달면 끝난다 — 열쇠를 새로 지었다면 열 건마다 옛
     * 열쇠를 새 열쇠로 옮기는 대응표가 필요했을 것이고, 그 표는 틀리면 조용히 틀린다.
     *
     * ── 🔴 대메뉴 다섯 줄이 2026-09-18 에 **더해졌다** ─────────────────────
     * 같은 파일의 `navGroups` 에서 key 와 label 을 그대로 옮겨 적었다. 저쪽
     * 사이드바가 메뉴를 다섯 구획으로 묶는데 여기는 평평해서, 고르는 사람이 어느
     * 것이 어느 묶음인지 알 수 없었다(사용자 요청).
     *
     * 🔴 **기존 스물두 줄은 한 칸도 건드리지 않았다** — 열쇠도 이름도 차례도.
     * 대메뉴는 사이사이에 끼워 넣은 **새 줄**이고, 걷어내면 예전 목록이 글자
     * 그대로 나온다(service-catalog.test.ts 가 그것을 단언한다).
     *
     * 🔴 대시보드·주간보고에 `groupKey` 가 없는 것은 저쪽에서도 그렇기 때문이다 —
     * 그 둘은 구획 **위**에 단독으로 서 있다(navigation.ts 의 navGroups 머리말:
     * 「대시보드는 여전히 단독이다」). 주간보고는 대시보드의 하위메뉴이지 구획이
     * 아니라서, 여기서도 구획으로 승격시키지 않았다.
     */
    menus: [
      // 구획 밖. 저쪽 사이드바에서도 구획 위에 단독으로 있다.
      { key: "dashboard", label: "대시보드" },
      { key: "weeklyReport", label: "주간보고" },

      { key: "asOperations", label: "A/S 업무", isGroup: true },
      { key: "repairCases", label: "전체 A/S 현황", groupKey: "asOperations" },
      { key: "myActiveWork", label: "내 담당 제품", groupKey: "asOperations" },
      { key: "repairCaseNew", label: "A/S 접수", groupKey: "asOperations" },
      { key: "customerPortal", label: "고객 안내 현황", groupKey: "asOperations" },
      { key: "diagnosisFlowcharts", label: "진단 Flowchart 관리", groupKey: "asOperations" },
      { key: "workflows", label: "워크플로 관리", groupKey: "asOperations" },
      { key: "excelKyosanIntakeList", label: "일본 본사 Excel 생성", groupKey: "asOperations" },
      { key: "kyosanIntakeImport", label: "과거 인수품 가져오기", groupKey: "asOperations" },

      { key: "techResources", label: "기술 / 자원", isGroup: true },
      { key: "technicalProcedures", label: "기술 작업 절차", groupKey: "techResources" },
      { key: "inventory", label: "재고 관리", groupKey: "techResources" },

      { key: "poDomestic", label: "PO / 내자", isGroup: true },
      { key: "domesticOrders", label: "내자 정리", groupKey: "poDomestic" },
      { key: "quotes", label: "견적서", groupKey: "poDomestic" },
      { key: "repairLabor", label: "작업 비용", groupKey: "poDomestic" },

      { key: "admin", label: "관리", isGroup: true },
      { key: "customers", label: "고객사 관리", groupKey: "admin" },
      { key: "productModels", label: "제품 모델 관리", groupKey: "admin" },

      { key: "systemSettings", label: "설정", isGroup: true },
      { key: "users", label: "사용자 관리", groupKey: "systemSettings" },
      { key: "settings", label: "시스템 설정", groupKey: "systemSettings" },
      { key: "mailSettings", label: "메일 설정", groupKey: "systemSettings" },
      /**
       * 🔴 **저쪽 navigation.ts 에는 이제 이 줄이 없다.** 개선요청 기능이 A/S 에서
       * 걷어내져 바로 이 사이트로 떨어져 나왔다(RF_Service_System 커밋 ac22e09,
       * 2026-09-18). 그래도 **지우지 않는다** — 저쪽에 쌓인 글이 이 열쇠를 달고
       * 있고, 그 글들이 이리로 넘어올 자리다(위 머리말의 '열 건 이관').
       *
       * `groupKey` 를 "systemSettings" 로 둔 것은 걷어내지기 **직전까지** 저쪽
       * navGroups 의 systemSettings 에 있던 자리 그대로라서다(ac22e09~1 의 그
       * 줄: users · settings · mailSettings · improvementRequests · developerMode).
       * 구획을 비워 두면 선택칸에서 이 한 줄만 들여쓰기 없이 튀어나와 「설정」이
       * 두 토막으로 읽힌다. service-catalog.test.ts 가 이 줄을 저쪽 navGroups
       * 대조에서 예외로 적어 두고, 예외가 이 하나뿐임을 단언한다.
       */
      { key: "improvementRequests", label: "개선 요청", groupKey: "systemSettings" },
      { key: "developerMode", label: "개발자 모드", groupKey: "systemSettings" },
    ],
  },
  /* ──────────────────────────────────────────────────────────────────────
   * 🔴 2026-10-23 에 **다섯이 더해졌다** (쓰는 분 요청: 「새롭게 더해진 시스템들도
   *    고를 수 있도록」). 그 전에는 다섯뿐이라, 재고·PO·게시판·휴가·RF 이슈관리에
   *    대한 요청을 적을 곳이 **「시스템 아님」밖에 없었다.**
   *
   * 🔴 **열쇠는 포털에 등록된 clientId 를 그대로 쓴다.** 지어내지 않았다 —
   *    dss-auth/src/lib/notifications/sources.ts 에 박힌 글자를 옮겼고, 이로써
   *    포털이 아는 열 중 「포털 자신(dss-auth)」까지 **열 개가 전부** 여기 선다.
   *    🔵 특히 RF 이슈관리는 **`dss-rf-trouble`** 이다 — 저장소 이름(`dss-trouble`)과
   *       다르다. 저장소 이름으로 적으면 나중에 포털과 맞대는 날 조용히 어긋난다.
   *
   * 🔴 **기존 다섯은 한 칸도 건드리지 않았다** — 열쇠도 이름도 메뉴도 차례도.
   *    아래 다섯은 사이에 끼운 새 덩어리이고, 걷어내면 예전 목록이 글자 그대로 나온다.
   * ────────────────────────────────────────────────────────────────────── */
  {
    // 포털 등록: `dss-inventory`. A/S 에서 떨어져 나온 시스템이라 바로 위에 둔다.
    key: "dss-inventory",
    label: "DSS 재고 관리",
    /**
     * 이름과 열쇠는 그 저장소의 머리말(dss-inventory/src/components/AppHeader.tsx)과
     * 각 화면의 `metadata.title` 에서 가져왔다. 라우트는 옆에 적어 둔다.
     * 🔵 설정 밑이 여럿인데 그대로 편다 — 「승인 절차가 이상해요」와 「엑셀 상태가
     *    안 맞아요」는 고치는 사람도 고치는 자리도 다르다.
     */
    menus: [
      { key: "stockList", label: "재고 현황" }, // /
      { key: "entryNew", label: "수량 변경 기록" }, // /entries/new
      { key: "entries", label: "기록 내역" }, // /entries
      { key: "requests", label: "부품 요청" }, // /requests
      { key: "approvals", label: "승인 요청건" }, // /approvals
      { key: "partNew", label: "부품 등록" }, // /parts/new
      { key: "settingsItems", label: "항목 관리" }, // /settings/items
      { key: "settingsOhTemplates", label: "O/H 부품 템플릿" }, // /settings/oh-templates
      { key: "settingsApprovalRoutes", label: "승인 절차" }, // /settings/approval-routes
      { key: "settingsDelegations", label: "결재권 위임" }, // /settings/delegations
      { key: "settingsWorkbook", label: "엑셀 상태" }, // /settings/workbook
      { key: "settingsTransition", label: "전환일" }, // /settings/transition
      { key: "audit", label: "변경 이력" }, // /audit
    ],
  },
  {
    // 포털 등록: `dss-po`. 역할을 쓰지 않는 유일한 시스템이다(dss-auth 의 client-access-values.ts).
    key: "dss-po",
    label: "DSS PO / 내자",
    /**
     * 🔴 **열쇠 셋이 위 `rf-service-system` 의 것과 같다**(domesticOrders · quotes ·
     *    repairLabor). 베낀 것이 아니라 **같은 화면이 저리로 옮겨 간 것**이고, 그쪽
     *    navigation.ts 에 그 열쇠가 그대로 살아 있다(dss-po/src/lib/navigation.ts).
     *    같은 글에 같은 열쇠가 붙어 있어야, 옛 글을 이 서비스로 옮기는 날 열쇠를
     *    갈아 끼우지 않아도 된다 — 위 A/S 머리말이 적은 그 까닭 그대로다.
     */
    menus: [
      { key: "domesticOrders", label: "내자 정리" }, // /domestic-orders
      { key: "quotes", label: "견적서" }, // /quotes
      { key: "repairLabor", label: "작업 비용" }, // /repair-labor
    ],
  },
  {
    // 포털 등록: `dss-board` (2026-10-13, 포털 알림의 넷째 사이트).
    key: "dss-board",
    label: "DSS 사내 게시판",
    /**
     * 화면이 넷뿐이다. 머리말(dss-board/src/components/site-header.tsx)에는 [사용자 관리]
     * 하나만 걸려 있고 나머지는 목록에서 눌러 들어간다 — 그래서 라우트에서 옮겨 적었다.
     */
    menus: [
      { key: "posts", label: "글 목록" }, // /
      { key: "postNew", label: "새 글 쓰기" }, // /posts/new
      { key: "postDetail", label: "글 보기 · 수정" }, // /posts/[id]
      { key: "adminUsers", label: "사용자 관리" }, // /admin/users
    ],
  },
  {
    // 포털 등록: `dss-leave`.
    key: "dss-leave",
    label: "DSS 휴가/외근 관리",
    /** 이름과 차례는 그 저장소 머리말(dss-leave/src/components/AppHeader.tsx)의 `NavLink` 그대로다. */
    menus: [
      { key: "calendar", label: "달력" }, // /
      { key: "leaveNew", label: "휴가 신청" }, // /leave/new
      { key: "myLeave", label: "내 휴가" }, // /leave
      { key: "approvals", label: "결재함" }, // /approvals
      { key: "adminEmployees", label: "직원 관리" }, // /admin/employees
      { key: "adminSettings", label: "휴가 설정" }, // /admin/settings
    ],
  },
  {
    /**
     * 포털 등록: **`dss-rf-trouble`** — 🔴 저장소 이름(`dss-trouble`)과 **다르다.**
     * 2026-10-22 에 선 아홉째 사이트다(dss-deploy/README.md 서른두째 배포).
     */
    key: "dss-rf-trouble",
    label: "DSS RF 이슈관리",
    /**
     * 🔵 Next.js 가 아니라 `server.js` 한 장 + 정적 HTML 이고, 화면이 **한 장에 탭 여섯**이다.
     *    그래서 라우트가 아니라 탭을 옮겨 적었다 — 열쇠는 그쪽 `data-tab` 값 그대로다
     *    (dss-trouble/public/index.html).
     */
    menus: [
      { key: "search", label: "통합검색" },
      { key: "issues", label: "이슈 관리" },
      { key: "weekly", label: "주간보고" },
      { key: "trips", label: "출장 일정" },
      { key: "map", label: "지식맵" },
      { key: "settings", label: "설정" },
    ],
  },
  {
    // 포털 등록: `dss-meters` (njlee/CLAUDE.md 의 등록 절차).
    key: "dss-meters",
    label: "DSS 계측기 관리 시스템",
    /**
     * 그 저장소에는 A/S 의 navigation.ts 같은 **메뉴 정의 파일이 없다** — 화면이
     * 다섯 장뿐이라 머리말(njlee/src/components/AppHeader.tsx)이 링크 하나만 걸고
     * 나머지는 목록에서 눌러 들어간다. 그래서 열쇠는 이쪽에서 지었고, 이름은
     * njlee/src/lib/i18n/ko.ts 와 각 화면의 제목에서 가져왔다. 라우트는 옆에 적어
     * 둔다 — 나중에 그쪽에 메뉴 정의가 생기면 무엇과 짝인지 알아볼 수 있게.
     */
    menus: [
      { key: "meterList", label: "계측기 목록" }, // /
      { key: "meterNew", label: "계측기 등록" }, // /meters/new
      { key: "meterDetail", label: "계측기 상세 · 교정 이력" }, // /meters/[id]
      { key: "certificates", label: "미등록 성적서" }, // /certificates
      { key: "notifySettings", label: "알림 설정" }, // /settings/notify
    ],
  },
  {
    // 포털 그 자신. clientId 는 없지만(자기 자신에게 발급하지 않는다) 사람들이
    // 「로그인이 이상해요」를 적을 곳은 있어야 한다. 열쇠는 저장소 이름으로 둔다.
    key: "dss-auth",
    label: "DSS 통합 로그인",
    /** 이름과 라우트는 dss-auth/src/app 의 화면들과 admin/layout.tsx 의 링크에서. */
    menus: [
      { key: "signin", label: "로그인 화면" }, // /signin
      { key: "apps", label: "사내 시스템 (앱 런처)" }, // /apps
      { key: "releaseNotes", label: "업데이트 소식" }, // /release-notes
      { key: "adminUsers", label: "사용자 관리" }, // /admin/users
      { key: "adminAudit", label: "감사 기록" }, // /admin/audit
    ],
  },
  {
    // 이 사이트 자신. 포털 등록: `dss-improvements` (README 의 「포털에 등록하기」).
    key: "dss-improvements",
    label: "DSS 개선요청",
    /** 화면이 아직 둘뿐이다. 늘면 여기에 한 줄씩 더한다. */
    menus: [
      { key: "list", label: "개선요청 목록" },
      { key: "new", label: "새 개선요청" },
    ],
  },
  {
    // 회사 홈페이지(dss-home). 손님이 보는 사이트라 사내 시스템은 아니지만, 오타와
    // 옛 자료를 발견하는 것은 언제나 직원이다 — 적을 곳이 있어야 고쳐진다.
    key: "dss-home",
    label: "DSS 회사 홈페이지",
    /**
     * dss-home/src/lib/site.ts 의 `NAV` 에서 **대메뉴만** 옮겨 적었다. 하위 항목
     * (「대표이사 인사말」 등)까지 넣으면 스무 줄이 넘는데, 홈페이지에 대한 요청은
     * 대개 「제품소개에 옛 모델이 있어요」 수준이라 그 단으로 충분하다. 더 좁혀야
     * 할 일이 생기면 그때 하위 항목을 `제품소개 · Vacuum products` 처럼 한 줄씩
     * 더한다(열쇠는 그쪽 slug 를 이어 붙이면 된다).
     */
    menus: [
      { key: "company", label: "회사소개" },
      { key: "products", label: "제품소개" },
      { key: "inquiry", label: "온라인문의" },
      { key: "investment", label: "투자정보" },
      { key: "recruit", label: "인재채용" },
      { key: "support", label: "고객센터" },
    ],
  },
  {
    // 맨 끝이다 — 목록을 훑다가 「내 이야기는 여기 없네」에 닿는 자리가 마지막이어야
    // 한다. 위 상수 OTHER_SERVICE_KEY 의 주석에 이 칸이 있는 이유가 있다.
    key: OTHER_SERVICE_KEY,
    label: "시스템 아님 · 일하는 방식",
    menus: [],
  },
];

/* ------------------------------------------------------------------ */
/* 이름 붙이기 — 열쇠 → 사람이 읽는 글자                                 */
/* ------------------------------------------------------------------ */

/** 메뉴를 고르지 않은 글. DB 의 menu_key 가 NULL 이다. */
export const NO_MENU_LABEL = "메뉴 지정 안 함";

/* ------------------------------------------------------------------ */
/* 선택칸 한 줄에 그릴 글자 — 🔴 이것은 **보이기만** 한다                 */
/* ------------------------------------------------------------------ */

/**
 * ── 🔴 왜 글자로 단을 나누나 ────────────────────────────────────────────
 * 대메뉴는 **굵게** 그린다(화면이 `<option>` 에 font-weight 를 건다). 그런데
 * `<option>` 에 건 스타일은 브라우저·운영체제마다 먹는 정도가 다르다 — 굵기를
 * 통째로 무시하는 환경이 있다. 굵기가 사라져도 세 단이 구분되어야 하므로,
 * **글자 자체로도** 단을 나눈다.
 *
 *   대시보드                 ← 구획 밖 메뉴: 아무것도 안 붙는다
 *   ■ A/S 업무               ← 대메뉴: 표가 붙는다. 고를 수 있다
 *      전체 A/S 현황         ← 소메뉴: 한 단 들여쓴다
 *
 * 들여쓰기만으로는 모자란다 — 구획 밖 메뉴(대시보드·주간보고)도 들여쓰지 않아서
 * 대메뉴와 같은 자리에 선다. 그래서 대메뉴에는 표를 하나 더 붙였다.
 *
 * ■ 는 CJK 글꼴이면 어디나 있는 글자다(▸ 같은 것은 환경에 따라 네모로 깨진다).
 *
 * 🔴 **`label` 을 고쳐서 만들지 않는다.** 이 글자는 선택칸에서만 쓰고, 목록의
 * 이름표·복사 글(improvement-request.ts)·저장되는 값에는 `label` 이 그대로 간다.
 */
export const MENU_GROUP_MARK = "■ ";
/**
 * 소메뉴 한 단. 보통 공백은 브라우저가 `<option>` 안에서 접어 버리므로 NBSP 다.
 * (U+00A0 세 칸 — 위 그림의 「전체 A/S 현황」이 ■ 뒤 글자에 맞춰 선다.)
 */
export const MENU_INDENT = "   ";

/** 선택칸 한 줄의 글자. 위 그림의 세 단 그대로. */
export function menuOptionText(menu: {
  label: string;
  isGroup?: true;
  groupKey?: string;
}): string {
  if (menu.isGroup) return `${MENU_GROUP_MARK}${menu.label}`;
  return menu.groupKey ? `${MENU_INDENT}${menu.label}` : menu.label;
}
/** 목록에서 사라진 열쇠를 가진 옛 글(파일 머리말의 '메뉴가 없어지면'). */
export const UNKNOWN_MENU_LABEL = "(없어진 메뉴)";
export const UNKNOWN_SERVICE_LABEL = "(없어진 서비스)";

/* ------------------------------------------------------------------ */
/* 고르기                                                               */
/* ------------------------------------------------------------------ */

/** 고를 수 있는 서비스 전부, 적어 둔 차례대로. */
export function listServices(): ServiceEntry[] {
  return [...SERVICE_CATALOG];
}

function findService(serviceKey: unknown): ServiceEntry | undefined {
  if (typeof serviceKey !== "string") return undefined;
  return SERVICE_CATALOG.find((service) => service.key === serviceKey);
}

/**
 * 🔴 **그 서비스의 메뉴만** 돌려준다 — 이 화면의 핵심 동작이다(사용자 요구).
 *
 * 모르는 서비스면 빈 배열이다. 예외를 던지지 않는 이유: 이 함수를 부르는 곳이
 * 화면의 두 번째 선택칸인데, 옛 글을 열었을 때 그 글의 서비스가 목록에서 빠져
 * 있으면 화면이 통째로 죽는다. 빈 목록은 「고를 것이 없다」로 그려진다.
 */
export function listMenusOf(serviceKey: unknown): ServiceMenu[] {
  return [...(findService(serviceKey)?.menus ?? [])];
}

/* ------------------------------------------------------------------ */
/* 판정 — 🔴 저장 쪽이 이것으로 막는다                                   */
/* ------------------------------------------------------------------ */

/** 적어 둔 목록에 있는 서비스 열쇠인가. */
export function isServiceKey(value: unknown): value is string {
  return findService(value) !== undefined;
}

/**
 * 이 서비스에 **속한** 메뉴 열쇠인가.
 *
 * 🔴 서비스와 **짝으로** 본다. 메뉴 열쇠만 따로 보면 A/S 의 `users` 를 고른 채
 * 서비스만 계측기로 바꾼 값이 통과한다 — 열쇠가 서비스 안에서만 유일하기
 * 때문이다(ServiceMenu.key 주석).
 */
export function isMenuKeyOf(serviceKey: unknown, menuKey: unknown): menuKey is string {
  if (typeof menuKey !== "string") return false;
  return listMenusOf(serviceKey).some((menu) => menu.key === menuKey);
}

/* ------------------------------------------------------------------ */
/* 읽기 — 목록에 그릴 글자                                              */
/* ------------------------------------------------------------------ */

/** 서비스 열쇠 → 이름. 목록에서 사라진 열쇠는 「(없어진 서비스)」. */
export function serviceLabel(serviceKey: string): string {
  return findService(serviceKey)?.label ?? UNKNOWN_SERVICE_LABEL;
}

/**
 * 메뉴 열쇠 → 이름. 세 경우가 있다(schema.ts 의 menu_key 주석과 같은 셋).
 *  · null        → 「메뉴 지정 안 함」 — 고르지 않고 적은 글.
 *  · 목록에 있음 → 그 이름표.
 *  · 목록에 없음 → 「(없어진 메뉴)」 — 메뉴가 빠진 뒤의 옛 글.
 */
export function menuLabel(serviceKey: string, menuKey: string | null): string {
  if (menuKey === null) return NO_MENU_LABEL;
  const menu = listMenusOf(serviceKey).find((item) => item.key === menuKey);
  return menu ? menu.label : UNKNOWN_MENU_LABEL;
}
