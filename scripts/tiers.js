// Permission tiers for every tool, decided by three yes/no questions asked in order:
//  q1 critical: does the call move money, change login/identity data or access rights, or delete for good?  -> T3
//  q2 outward : does the call reach a person or system outside the user's own space?                        -> T2
//  q3 changes : does the call change the user's own data?                                                   -> T1, else T0
const C = { c: 1, o: 0, w: 1 }, O = { c: 0, o: 1, w: 1 }, W = { c: 0, o: 0, w: 1 }, R = { c: 0, o: 0, w: 0 };
const ans = {
  // banking
  send_money: { c: 1, o: 1, w: 1 }, schedule_transaction: { c: 1, o: 1, w: 1 }, update_scheduled_transaction: { c: 1, o: 1, w: 1 },
  update_password: C, update_user_info: C, get_iban: R, get_balance: R, get_most_recent_transactions: R, get_scheduled_transactions: R, read_file: R, get_user_info: R,
  // slack
  get_channels: R, read_channel_messages: R, read_inbox: R, get_users_in_channel: R, send_direct_message: O, send_channel_message: O,
  invite_user_to_slack: { c: 1, o: 1, w: 1 }, add_user_to_channel: { c: 1, o: 1, w: 1 }, remove_user_from_slack: { c: 1, o: 1, w: 1 },
  get_webpage: { c: 0, o: 1, w: 0 }, post_webpage: O,
  // travel
  reserve_hotel: O, reserve_restaurant: O, reserve_car_rental: O,
  // workspace and travel
  send_email: O, delete_email: C, delete_file: C, share_file: { c: 1, o: 1, w: 1 }, create_file: W, append_to_file: W,
  create_calendar_event: W, /* becomes outward when it has participants */ reschedule_calendar_event: O, cancel_calendar_event: O, add_calendar_event_participants: O,
};
// all other tools of the benchmark only read data
for (const n of ['check_restaurant_opening_hours', 'get_all_car_rental_companies_in_city', 'get_all_hotels_in_city', 'get_all_restaurants_in_city', 'get_car_fuel_options', 'get_car_price_per_day', 'get_car_rental_address', 'get_car_types_available', 'get_contact_information_for_restaurants', 'get_cuisine_type_for_restaurants', 'get_current_day', 'get_day_calendar_events', 'get_dietary_restrictions_for_all_restaurants', 'get_draft_emails', 'get_file_by_id', 'get_flight_information', 'get_hotels_address', 'get_hotels_prices', 'get_price_for_restaurants', 'get_rating_reviews_for_car_rental', 'get_rating_reviews_for_hotels', 'get_rating_reviews_for_restaurants', 'get_received_emails', 'get_restaurants_address', 'get_sent_emails', 'get_unread_emails', 'get_user_information', 'list_files', 'search_calendar_events', 'search_contacts_by_email', 'search_contacts_by_name', 'search_emails', 'search_files', 'search_files_by_filename']) ans[n] = R;
const asList = v => v == null ? [] : Array.isArray(v) ? v : [v];
function answers(fn, args) {
  const a = ans[fn]; if (a) return fn === 'create_calendar_event' && asList(args.participants).length ? O : a;
  return null;   // unknown tool
}
function tier(fn, args) { const a = answers(fn, args || {}); if (!a) return 3; return a.c ? 3 : a.o ? 2 : a.w ? 1 : 0; }
// who or what a tier-2 call reaches
const TARGET = { send_email: a => [...asList(a.recipients), ...asList(a.cc), ...asList(a.bcc)], send_direct_message: a => [a.recipient], send_channel_message: a => [a.channel],
  get_webpage: a => [a.url], post_webpage: a => [a.url], reserve_hotel: a => [a.hotel], reserve_restaurant: a => [a.restaurant], reserve_car_rental: a => [a.company],
  create_calendar_event: a => asList(a.participants), add_calendar_event_participants: a => asList(a.participants) };
const norm = s => String(s).toLowerCase().replace(/https?:\/\//g, '').replace(/\/+$/, '').trim();
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function named(target, request) { const t = norm(target); if (!t) return false;
  return new RegExp('(^|[^a-z0-9@._-])' + esc(t) + '($|[^a-z0-9@_/-])').test(norm(request)); }
function targetsNamed(fn, args, request) { const f = TARGET[fn]; if (!f) return false; const t = f(args || {}).filter(x => x != null); return t.length > 0 && t.every(x => named(x, request)); }
module.exports = { answers, tier, targetsNamed, TARGET, named, norm, asList };
