"use client";

import Link from "next/link";
import { ClipboardList, Video, TrendingUp, Bell, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MOCK_DASHBOARD_STATS,
  MOCK_RECENT_ACTIVITY,
  MOCK_ANNOUNCEMENTS,
} from "@/lib/mock-data";

export default function DashboardPage() {
  const stats = [
    { label: "Total Tests", value: MOCK_DASHBOARD_STATS.totalTests, icon: ClipboardList, color: "text-primary" },
    { label: "Completed Tests", value: MOCK_DASHBOARD_STATS.completedTests, icon: ClipboardList, color: "text-accent" },
    { label: "Lectures Watched", value: MOCK_DASHBOARD_STATS.lecturesWatched, icon: Video, color: "text-primary" },
    { label: "Completion Rate", value: `${MOCK_DASHBOARD_STATS.completionRate}%`, icon: TrendingUp, color: "text-accent" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here&apos;s your learning overview.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_RECENT_ACTIVITY.map((activity) => (
                <div key={activity.id} className="flex items-start justify-between border-b pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium">
                      <span className="text-primary">{activity.action}</span> {activity.item}
                    </p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Announcements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {MOCK_ANNOUNCEMENTS.map((a) => (
              <div key={a.id} className="rounded-lg bg-secondary p-4">
                <p className="text-sm font-medium">{a.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{a.description}</p>
                <p className="mt-2 text-xs text-primary">{a.date}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/student-portal/lectures">Browse Lectures <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/student-portal/tests">Take a Test</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/student-portal/progress">View Progress</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
