import { Injectable, NotFoundException } from '@nestjs/common';
import { Community } from './community.entity';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (search) {
      const q = search.toLowerCase();
      return this.communities.filter((c) => c.name.toLowerCase().includes(q));
    }
    return this.communities;
  }

  findOne(id: string): Community {
    const community = this.communities.find((c) => c.id === id);
    if (!community) {
      throw new NotFoundException(`Community with id ${id} not found`);
    }
    return community;
  }

  create(input: Omit<Community, 'id' | 'createdAt'>): Community {
    const community: Community = {
      id: crypto.randomUUID(),
      ...input,
      createdAt: new Date(),
    };
    this.communities.push(community);
    return community;
  }
}
