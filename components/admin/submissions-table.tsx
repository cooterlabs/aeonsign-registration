"use client";

import { Table } from "@heroui/react";
import type { Registration } from "@/lib/db";

function formatRegisteredAt(isoDate: string): string {
  return `${new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(isoDate))} UTC`;
}

export function SubmissionsTable({ registrations }: { registrations: Registration[] }) {
  return (
    <Table>
      <Table.ScrollContainer>
        <Table.Content aria-label="Registrations">
          <Table.Header>
            <Table.Column isRowHeader>Name</Table.Column>
            <Table.Column>Email</Table.Column>
            <Table.Column>Country</Table.Column>
            <Table.Column>Industry</Table.Column>
            <Table.Column>Phone</Table.Column>
            <Table.Column>Timezone</Table.Column>
            <Table.Column>Email sent</Table.Column>
            <Table.Column>Registered at</Table.Column>
          </Table.Header>
          <Table.Body>
            {registrations.map((registration) => (
              <Table.Row key={registration.id}>
                <Table.Cell>
                  {registration.firstName} {registration.lastName}
                </Table.Cell>
                <Table.Cell>{registration.email}</Table.Cell>
                <Table.Cell>{registration.country}</Table.Cell>
                <Table.Cell>{registration.industry}</Table.Cell>
                <Table.Cell>{registration.phone || "—"}</Table.Cell>
                <Table.Cell>{registration.timezone}</Table.Cell>
                <Table.Cell>{registration.emailSent ? "Sent" : "Failed"}</Table.Cell>
                <Table.Cell>{formatRegisteredAt(registration.createdAt)}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
}
