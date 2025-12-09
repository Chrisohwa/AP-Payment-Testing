import { lazy } from "react";
import WithSuspense from "../loader/WithSuspense";
import { PATHS } from "./constants";
import { Navigate } from "react-router-dom";
import NotFound from "../common/NotFound"



const { DASHBOARD, CARD,TRANSFER,NQR } =
  PATHS;

const Dashboard = WithSuspense(lazy(() => import("../pages/dashboard/Dashboard")));
const Card = WithSuspense(lazy(() => import("../pages/card/CardPayments")));
const Transfer = WithSuspense(lazy(() => import("../pages/transfer/TransferPayments")));
const Nqr = WithSuspense(lazy(() => import("../pages/nqr/NqrPayments")));




export const ROUTES = [
  { path: DASHBOARD, element: <Dashboard /> },
  { path: CARD, element: <Card /> },
  { path: TRANSFER, element: <Transfer /> },
  { path: NQR, element: <Nqr /> },
  
  {
    path: "*",
    element: <NotFound />,
  },
];
