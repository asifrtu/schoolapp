// ======================================================
// BASE REPOSITORY
// ======================================================

export class BaseRepository<
  TDelegate extends {
    findFirst: Function;
    findUnique: Function;
    findMany: Function;
    create: Function;
    update: Function;
    delete: Function;
    count: Function;
  }
> {

  constructor(
    protected model: TDelegate
  ) {}

  // ====================================================
  // FIND FIRST
  // ====================================================

  findFirst(
    args?: Parameters<
      TDelegate["findFirst"]
    >[0]
  ) {

    return this.model.findFirst(args);
  }

  // ====================================================
  // FIND UNIQUE
  // ====================================================

  findUnique(
    args: Parameters<
      TDelegate["findUnique"]
    >[0]
  ) {

    return this.model.findUnique(args);
  }

  // ====================================================
  // FIND MANY
  // ====================================================

  findMany(
    args?: Parameters<
      TDelegate["findMany"]
    >[0]
  ) {

    return this.model.findMany(args);
  }

  // ====================================================
  // CREATE
  // ====================================================

  create(
    args: Parameters<
      TDelegate["create"]
    >[0]
  ) {

    return this.model.create(args);
  }

  // ====================================================
  // UPDATE
  // ====================================================

  update(
    args: Parameters<
      TDelegate["update"]
    >[0]
  ) {

    return this.model.update(args);
  }

  // ====================================================
  // DELETE
  // ====================================================

  delete(
    args: Parameters<
      TDelegate["delete"]
    >[0]
  ) {

    return this.model.delete(args);
  }

  // ====================================================
  // COUNT
  // ====================================================

  count(
    args?: Parameters<
      TDelegate["count"]
    >[0]
  ) {

    return this.model.count(args);
  }
}