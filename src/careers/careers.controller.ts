// src/careers/careers.controller.ts
// http://localhost:3000/careers
import { Controller, Get, Param } from '@nestjs/common';

@Controller('careers')
export class CareersController {
  private careers = [
    {
      id: 1,
      title: 'Behind our growth-driven workplace culture',
      description: 'Explore how Task Source builds a workplace focused on learning and growth.',
    },
    {
      id: 2,
      title: 'How teams improve productivity',
      description: 'Simple ideas to improve daily workflow and team performance.',
    },
    {
      "id": "24",
      "title": "Accounts Executive",
      "experience": null,
      "location": "Indore"
    },
    {
      "id": "26",
      "title": "Back Office Executive",
      "experience": null,
      "location": "Indore"
    },
    {
      "id": "23",
      "title": "Content Writer",
      "experience": null,
      "location": "Indore"
    },
    {
      "id": "27",
      "title": "HR Executive (Female Candidates Only)",
      "experience": null,
      "location": "Indore"
    },
    {
      "id": "25",
      "title": "Sales Executive",
      "experience": null,
      "location": "Indore"
    },
    {
      "id": "10",
      "title": "Vice President of Technology",
      "experience": "Minimum 8 Years",
      "location": " Indore"
    }
  ];

  @Get()
  getAllCareers() {
    return {
      success: true,
      data: this.careers,
    };
  }

  @Get(':id')
  getSingleCareers(@Param('id') id: string) {
    const careers = this.careers.find((item) => item.id === Number(id));

    return {
      success: true,
      data: careers || null,
    };
  }
}

