# System Design Document

## 1. User Stories (At least 6)
1. As a **visitor**, I want to browse a list of communities so I can discover groups to join.
2. As a **visitor**, I want to search communities by name so I can quickly find a specific group.
3. As a **visitor**, I want to view a community's details so I can understand what it is about.
4. As a **member**, I want to join a community so I can participate in its activities.
5. As a **member**, I want to create a post inside a community so I can share updates with others.
6. As a **community admin**, I want to create a new community so others can join it.
7. As a **community admin**, I want to update or delete a community I manage so I can keep information accurate.

## 2. Roles (Both Levels)
| Role | Description | Permissions |
|---|---|---|
| **Visitor / Guest** | Unauthenticated user | Browse communities, search communities, view community details |
| **Member** | Authenticated regular user | Everything a visitor can do + join communities, create posts, comment |
| **Admin** | Community or platform administrator | Everything a member can do + create, update, delete communities, moderate content |

*(If "both levels" means system-level vs community-level, clarify: **System Admin** manages the whole platform; **Community Admin** manages a specific community.)*

## 3. Entities (All five, with fields)
1. **User**
   - `id` (string / ObjectId)
   - `name` (string)
   - `email` (string)
   - `passwordHash` (string)
   - `role` (string: "member" | "admin")
   - `createdAt` (Date)

2. **Community**
   - `id` (string / ObjectId)
   - `name` (string)
   - `description` (string)
   - `type` (string)
   - `createdAt` (Date)

3. **Membership**
   - `id` (string / ObjectId)
   - `userId` (string / ObjectId)
   - `communityId` (string / ObjectId)
   - `role` (string: "member" | "admin")
   - `joinedAt` (Date)

4. **Post**
   - `id` (string / ObjectId)
   - `communityId` (string / ObjectId)
   - `authorId` (string / ObjectId)
   - `title` (string)
   - `content` (string)
   - `createdAt` (Date)

5. **Comment**
   - `id` (string / ObjectId)
   - `postId` (string / ObjectId)
   - `authorId` (string / ObjectId)
   - `content` (string)
   - `createdAt` (Date)

## 4. API (Endpoint Table)
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/communities` | List all communities (supports `?search=` by name) | Public |
| GET | `/api/communities/:id` | Get a single community by ID (404 if not found) | Public |
| POST | `/api/communities` | Create a new community | Admin |
| PATCH | `/api/communities/:id` | Update a community | Admin |
| DELETE | `/api/communities/:id` | Delete a community | Admin |
| POST | `/api/communities/:id/join` | Join a community | Member |
