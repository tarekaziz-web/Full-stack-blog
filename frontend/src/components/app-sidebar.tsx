"use client"

import * as React from "react"
import {
  SquareMenu,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

// This is sample data.
const data = {
  user: {
    name: "Nasrullah Mansur",
    email: "test@email.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Blog Category ",
      url: "#",
      icon: SquareMenu,
      isActive: false,
      items: [
        {
          title: "All Categories",
          url: "/me/all-category",
        },
        {
          title: "Create Category",
          url: "/me/create-category",
        },
      ],
    },
    {
      title: "Blogs ",
      url: "#",
      icon: SquareMenu,
      isActive: false,
      items: [
        {
          title: "All Blogs",
          url: "/me/all-blogs",
        },
        {
          title: "Create Blog",
          url: "/me/create-blog",
        },
      ],
    },

  ],

}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        {/* <TeamSwitcher teams={data.teams} /> */}
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
