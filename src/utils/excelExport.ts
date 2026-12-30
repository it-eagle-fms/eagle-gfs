import { type Row } from 'write-excel-file/browser';
import { apiRequest, isBackendConfigured } from '@/services/apiClient';
import {
  formatClockTime,
  formatDayName,
  formatShortDate,
  getDateBucket,
} from '@/utils/dateBuckets';
import { type StoredInquiry, type StoredSubscriber } from '@/utils/inquiryDelivery';

function headerCell(label: string) {
  return {
    value: label,
    type: String,
    fontWeight: 'bold' as const,
    textColor: '#FFFFFF',
    backgroundColor: '#182B49',
    alignVertical: 'center' as const,
    height: 26,
    borderColor: '#D4AF37',
    borderStyle: 'thin' as const,
  };
}

function textCell(value: string, wrap = false) {
  return {
    value,
    type: String,
    alignVertical: 'top' as const,
    wrap,
  };
}

function getBucketLabel(iso: string): string {
  const bucket = getDateBucket(iso);
  if (bucket === 'today') return 'Today';
  if (bucket === 'yesterday') return 'Yesterday Backup';
  return 'Earlier Backup';
}

export function buildEnquiriesSheetRows(inquiries: StoredInquiry[]): Row[] {
  const headers: Row = [
    headerCell('Sr. No.'),
    headerCell('Day'),
    headerCell('Date'),
    headerCell('Time'),
    headerCell('Schedule Group'),
    headerCell('Customer Name'),
    headerCell('Company / Property'),
    headerCell('Phone Number'),
    headerCell('Email Address'),
    headerCell('Enquiry Type'),
    headerCell('Requirement / Category'),
    headerCell('Source Page'),
    headerCell('Customer Message'),
    headerCell('Storage'),
  ];

  const dataRows: Row[] = inquiries.map((inq, idx) => [
    { value: idx + 1, type: Number, align: 'center' as const, alignVertical: 'top' as const },
    textCell(formatDayName(inq.createdAt)),
    textCell(formatShortDate(inq.createdAt)),
    textCell(formatClockTime(inq.createdAt)),
    textCell(getBucketLabel(inq.createdAt)),
    textCell(inq.name),
    textCell(inq.company ?? ''),
    textCell(inq.phone),
    textCell(inq.email),
    textCell(inq.intent === 'visit' ? 'Site Visit' : 'Quote'),
    textCell(inq.category ?? ''),
    textCell(inq.source),
    textCell(inq.details, true),
    textCell(inq.remoteDelivered ? 'Server db.json' : 'Browser Local'),
  ]);

  return [headers, ...dataRows];
}

export function buildSubscribersSheetRows(subscribers: StoredSubscriber[]): Row[] {
  const headers: Row = [
    headerCell('Sr. No.'),
    headerCell('Day'),
    headerCell('Date'),
    headerCell('Time'),
    headerCell('Email Address'),
  ];

  const dataRows: Row[] = subscribers.map((sub, idx) => [
    { value: idx + 1, type: Number, align: 'center' as const, alignVertical: 'top' as const },
    textCell(formatDayName(sub.createdAt)),
    textCell(formatShortDate(sub.createdAt)),
    textCell(formatClockTime(sub.createdAt)),
    textCell(sub.email),
  ]);

  return [headers, ...dataRows];
}

const ENQUIRY_COLUMNS = [
  { width: 9 },
  { width: 14 },
  { width: 15 },
  { width: 12 },
  { width: 18 },
  { width: 22 },
  { width: 24 },
  { width: 18 },
  { width: 28 },
  { width: 14 },
  { width: 26 },
  { width: 18 },
  { width: 46 },
  { width: 16 },
];

const SUBSCRIBER_COLUMNS = [
  { width: 9 },
  { width: 14 },
  { width: 15 },
  { width: 12 },
  { width: 34 },
];

/**
 * Builds organized Today / Yesterday Backup / All By Day & Date / Subscribers Excel sheets.
 */
export async function createCustomerEnquiriesWorkbook(
  inquiries: StoredInquiry[],
  subscribers: StoredSubscriber[] = [],
) {
  const { default: writeXlsxFile } = await import('write-excel-file/browser');
  const todayInquiries = inquiries.filter(
    (inq) => getDateBucket(inq.createdAt) === 'today',
  );
  const yesterdayInquiries = inquiries.filter(
    (inq) => getDateBucket(inq.createdAt) === 'yesterday',
  );

  const sheets = [
    {
      sheet: 'Today Enquiries',
      data: buildEnquiriesSheetRows(todayInquiries),
      columns: ENQUIRY_COLUMNS,
      stickyRowsCount: 1,
    },
    {
      sheet: 'Yesterday Backup',
      data: buildEnquiriesSheetRows(yesterdayInquiries),
      columns: ENQUIRY_COLUMNS,
      stickyRowsCount: 1,
    },
    {
      sheet: 'All By Day & Date',
      data: buildEnquiriesSheetRows(inquiries),
      columns: ENQUIRY_COLUMNS,
      stickyRowsCount: 1,
    },
    ...(subscribers.length > 0
      ? [
          {
            sheet: 'Email Subscribers',
            data: buildSubscribersSheetRows(subscribers),
            columns: SUBSCRIBER_COLUMNS,
            stickyRowsCount: 1,
          },
        ]
      : []),
  ];

  return writeXlsxFile(sheets, {
    fontFamily: 'Calibri',
    fontSize: 11,
    worker: false,
  });
}

export async function downloadCustomerEnquiriesExcel(
  inquiries: StoredInquiry[],
  subscribers: StoredSubscriber[] = [],
): Promise<{ openedOnDesktop: boolean; filePath?: string }> {
  if (!isBackendConfigured()) {
    throw new Error(
      'Local backend server is not configured. Start `npm run server` to open directly in Desktop Excel.',
    );
  }

  const res = await apiRequest<{
    ok: boolean;
    opened: boolean;
    filePath?: string;
    reason?: string;
  }>('/api/admin/open-enquiries-excel', {
    method: 'POST',
    body: JSON.stringify({ mode: 'enquiries', inquiries, subscribers }),
  });

  if (!res.opened) {
    throw new Error(
      res.reason ?? 'Unable to launch Desktop Excel from this host.',
    );
  }

  return { openedOnDesktop: true, filePath: res.filePath };
}

export async function downloadSubscribersExcel(
  subscribers: StoredSubscriber[],
): Promise<{ openedOnDesktop: boolean; filePath?: string }> {
  if (!isBackendConfigured()) {
    throw new Error(
      'Local backend server is not configured. Start `npm run server` to open directly in Desktop Excel.',
    );
  }

  const res = await apiRequest<{
    ok: boolean;
    opened: boolean;
    filePath?: string;
    reason?: string;
  }>('/api/admin/open-enquiries-excel', {
    method: 'POST',
    body: JSON.stringify({ mode: 'subscribers', subscribers }),
  });

  if (!res.opened) {
    throw new Error(
      res.reason ?? 'Unable to launch Desktop Excel from this host.',
    );
  }

  return { openedOnDesktop: true, filePath: res.filePath };
}
