export const validateUid = (uid: string) => {
  const validateID = uid.substring(0, 2).toUpperCase() === 'ID';
  return validateID;
};
