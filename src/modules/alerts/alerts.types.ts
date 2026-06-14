export type GetAlertsQuery = {
  department?: string;
  risk?: string;

  sourceIp?: string;
  targetIp?: string;
  severity?: number | number[];
  alertName?: string;

  from?: string;
  to?: string;

  sort?: 'timestamp' | 'severity';
  order?: 'asc' | 'desc';

  page?: number;
  limit?: number;
};

export type GetMonitoredAlertsQuery = {
  page?: number;
  limit?: number;

  sourceIp?: string;
  targetIp?: string;

  severity?: number | number[];
  alertName?: string;

  from?: string;
  to?: string;

  sort?: 'timestamp' | 'severity';
  order?: 'asc' | 'desc';
};
