type ErrorResponse = {
  httpCode: number;
  code: string;
  message: string;
};

export class CustomError extends Error {
  private response: ErrorResponse;

  constructor(response: ErrorResponse) {
    super(response.message);
    this.response = response;
  }

  public getResponse(): ErrorResponse {
    return this.response;
  }
}
