import * as React from 'react';
import {Suspense} from "react";
import {Outlet} from "react-router-dom";

import {AuthGuard} from "../../auth/guard";
import {LoadingScreen} from "../loading-screen";
import DashboardLayout from "../../layouts/dashboard";

export default function AuthPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <Suspense fallback={<LoadingScreen />}>
          <Outlet />
        </Suspense>
      </DashboardLayout>
    </AuthGuard>
  );
}
