import { Injectable } from '@nestjs/common';

export interface Inspector {
  id: string;
  name: string;
  regionCodes: string[];
}

@Injectable()
export class InspectorsService {
  private data: Inspector[] = [
    { id: 'INS-1', name: 'John Chen', regionCodes: ['SH-PD', 'SH-HQ'] },
    { id: 'INS-2', name: 'Sarah Wang', regionCodes: ['GZ-BY', 'GZ-HD'] },
    { id: 'INS-3', name: 'Mike Zhang', regionCodes: ['SZ-NS', 'SZ-FT'] },
  ];

  findAll(): Inspector[] {
    return this.data;
  }
}

