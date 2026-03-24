import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('leads')
export class LeadsController {
  @Get()
  getLeads() {
    return { message: 'Fetching all insurance leads' };
  }

  @Post()
  createLead(@Body() body: any) {
    console.log('Lead Received:', body);
    return { success: true, received: body };
  }
}