import { Provider } from "@angular/core";
import { BLOG_REPOSITORY } from "./domain/repositories/blog.repository";
import { BOOKING_REPOSITORY } from "./domain/repositories/booking.repository";
import { CONTACT_REPOSITORY } from "./domain/repositories/contact.repository";
import { ApiBlogRepository } from "./infrastructure/repositories/api/api-blog.repository";
import { ApiBookingRepository } from "./infrastructure/repositories/api/api-booking.repository";
import { ApiContactRepository } from "./infrastructure/repositories/api/api-contact.repository";

export const repositoryProviders: Provider[] = [
  ApiBlogRepository,
  ApiBookingRepository,
  ApiContactRepository,
  {
    provide: BLOG_REPOSITORY,
    useExisting: ApiBlogRepository,
  },
  {
    provide: BOOKING_REPOSITORY,
    useExisting: ApiBookingRepository,
  },
  {
    provide: CONTACT_REPOSITORY,
    useExisting: ApiContactRepository,
  },
];
