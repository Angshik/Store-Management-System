
export const navConfig = [
  {
    id: "security",
    label: "Security",
    children: [
      {
        id: "security-transaction",
        label: "Transaction",
        children: [
          {
            id: "creation-of-user",
            label: "Creation of User",
            path: "/security/transaction/creation-user",
          },
          {
            id: "portal-admin",
            label: "Portal Admin",
            path: "/security/transaction/portal-admin",
          },
          {
            id: "change-login-password",
            label: "Change Login Password",
            path: "/security/transaction/change-login-password",
          },
          {
            id: "reset-login-password",
            label: "Reset Login Password",
            path: "/security/transaction/reset-login-password",
          },
          {
            id: "creation-of-roles",
            label: "Creation of Roles",
            path: "/security/transaction/creation-roles",
          },
        ],
      },
    ],
  },
  {
    id: "store",
    label: "Store",
    children: [
      {
        id: "store-master",
        label: "Master",
        children: [
          {
            id: "depo-master",
            label: "Depo Master",
            path: "/store/master/depo-master",
          },
          
        ],
      },
      {
        id: "store-transaction",
        label: "Transaction",
        // Items to be provided later — intentionally left empty.
        children: [
            {
            id: "indent-entry",
            label: "Indent Entry",
            path: "/store/transaction/indent-entry",
          },
        ],
      },
      {
        id: "store-report",
        label: "Report",
        // Items to be provided later — intentionally left empty.
        children: [
           {
            id:"depo-wise-grn-register",
            label:"DEPO WISE GRN REGISTER",
            path:"/store/report/depo-wise-grn-register"
           },
        ],
      },
    ],
  },
];
